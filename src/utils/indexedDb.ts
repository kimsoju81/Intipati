const DB_NAME = 'metafizik_pernomboran_cache';
const STORE_NAME = 'archives';
const STORE_NOTES = 'notes';
const STORE_SYNC_QUEUE = 'sync_queue';
const DB_VERSION = 2;

export interface OfflineNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  source?: string;
}

export interface SyncQueueItem {
  id: string;
  type: 'profile_saved' | 'note_saved' | 'note_deleted' | 'shared_content';
  payload: unknown;
  createdAt: string;
}

export interface OfflineDataStatus {
  indexedDbSupported: boolean;
  archiveKeys: string[];
  notesCount: number;
  pendingSyncCount: number;
  lastSyncedAt: string | null;
  lastWarmAt: string | null;
}

function openCacheDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
        if (!db.objectStoreNames.contains(STORE_NOTES)) {
          db.createObjectStore(STORE_NOTES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_SYNC_QUEUE)) {
          db.createObjectStore(STORE_SYNC_QUEUE, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function cacheArchiveData(key: string, payload: unknown): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(payload, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Abaikan ralat cache jika ruang storan penuh / mod peribadi
  } finally {
    db.close();
  }
}

export async function readCachedArchive<T>(key: string): Promise<T | null> {
  const db = await openCacheDb();
  if (!db) return null;
  try {
    return await new Promise<T | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  } finally {
    db.close();
  }
}

export async function saveOfflineNote(note: OfflineNote): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NOTES, 'readwrite');
      tx.objectStore(STORE_NOTES).put(note);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } finally {
    db.close();
  }
}

export async function listOfflineNotes(): Promise<OfflineNote[]> {
  const db = await openCacheDb();
  if (!db) return [];
  try {
    const items = await new Promise<OfflineNote[]>((resolve) => {
      const tx = db.transaction(STORE_NOTES, 'readonly');
      const req = tx.objectStore(STORE_NOTES).getAll();
      req.onsuccess = () => resolve((req.result as OfflineNote[]) || []);
      req.onerror = () => resolve([]);
    });
    return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } finally {
    db.close();
  }
}

export async function deleteOfflineNote(id: string): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NOTES, 'readwrite');
      tx.objectStore(STORE_NOTES).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } finally {
    db.close();
  }
}

export async function enqueueSyncTask(
  type: SyncQueueItem['type'],
  payload: unknown,
): Promise<SyncQueueItem | null> {
  const db = await openCacheDb();
  if (!db) return null;
  const item: SyncQueueItem = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    payload,
    createdAt: new Date().toISOString(),
  };
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_SYNC_QUEUE, 'readwrite');
      tx.objectStore(STORE_SYNC_QUEUE).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    return item;
  } finally {
    db.close();
  }
}

export async function getOfflineDataStatus(): Promise<OfflineDataStatus> {
  const db = await openCacheDb();
  if (!db) {
    return {
      indexedDbSupported: false,
      archiveKeys: [],
      notesCount: 0,
      pendingSyncCount: 0,
      lastSyncedAt: null,
      lastWarmAt: null,
    };
  }
  try {
    const [archiveKeys, notesCount, pendingSyncCount, lastSyncMeta, warmMeta] =
      await Promise.all([
        new Promise<string[]>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).getAllKeys();
          req.onsuccess = () =>
            resolve(((req.result as IDBValidKey[]) || []).map((k) => String(k)));
          req.onerror = () => resolve([]);
        }),
        new Promise<number>((resolve) => {
          const tx = db.transaction(STORE_NOTES, 'readonly');
          const req = tx.objectStore(STORE_NOTES).count();
          req.onsuccess = () => resolve(req.result || 0);
          req.onerror = () => resolve(0);
        }),
        new Promise<number>((resolve) => {
          const tx = db.transaction(STORE_SYNC_QUEUE, 'readonly');
          const req = tx.objectStore(STORE_SYNC_QUEUE).count();
          req.onsuccess = () => resolve(req.result || 0);
          req.onerror = () => resolve(0);
        }),
        new Promise<{ lastSyncedAt?: string } | null>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get('sw_last_sync');
          req.onsuccess = () =>
            resolve((req.result as { lastSyncedAt?: string } | undefined) ?? null);
          req.onerror = () => resolve(null);
        }),
        new Promise<{ updatedAt?: string } | null>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get('sw_offline_manifest');
          req.onsuccess = () =>
            resolve((req.result as { updatedAt?: string } | undefined) ?? null);
          req.onerror = () => resolve(null);
        }),
      ]);

    return {
      indexedDbSupported: true,
      archiveKeys,
      notesCount,
      pendingSyncCount,
      lastSyncedAt: lastSyncMeta?.lastSyncedAt ?? null,
      lastWarmAt: warmMeta?.updatedAt ?? null,
    };
  } finally {
    db.close();
  }
}
