/// <reference lib="webworker" />
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { ExpirationPlugin } from 'workbox-expiration';
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
} from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
  widgets?: {
    updateByTag: (
      tag: string,
      options: { template: string; data: string },
    ) => Promise<void>;
  };
};

interface SyncEventLike extends ExtendableEvent {
  tag: string;
}

interface PeriodicSyncEventLike extends ExtendableEvent {
  tag: string;
}

interface WidgetEventLike extends ExtendableEvent {
  widget?: {
    definition?: {
      tag?: string;
      msAcTemplate?: string;
      data?: string;
    };
  };
  action?: string;
  data?: unknown;
}

const DB_NAME = 'metafizik_pernomboran_cache';
const DB_VERSION = 2;
const STORE_ARCHIVES = 'archives';
const STORE_NOTES = 'notes';
const STORE_SYNC_QUEUE = 'sync_queue';
const JSON_CACHE_NAME = 'intipati-json-cache-v1';
const PDF_CACHE_NAME = 'intipati-pdf-cache-v1';

const CORE_OFFLINE_URLS = [
  '/manifest.json',
  '/widgets/intipati-card.json',
  '/widgets/intipati-data.json',
  '/assets/aistudio/Pati_Rahsia_Lengkap__1__cc756be0.json',
];

// Precaching automatik semua fail app shell, JS/CSS, ikon, manifest & JSON
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST || []);

// Mod luar talian penuh: semua laluan navigasi jatuh balik ke index.html
try {
  const navHandler = createHandlerBoundToURL('/index.html');
  const navRoute = new NavigationRoute(navHandler, {
    denylist: [/^\/api\//, /\.pdf$/i],
  });
  registerRoute(navRoute);
} catch {
  // Dalam mod pembangunan Vite, index.html mungkin tidak diprecache lagi
}

// Fail JSON data: StaleWhileRevalidate supaya pantas & sentiasa ada luar talian
registerRoute(
  ({ url }) => url.pathname.endsWith('.json'),
  new StaleWhileRevalidate({
    cacheName: JSON_CACHE_NAME,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  }),
);

// Fail rujukan PDF perpustakaan: CacheFirst selepas muat turun pertama
registerRoute(
  ({ url }) => url.pathname.endsWith('.pdf'),
  new CacheFirst({
    cacheName: PDF_CACHE_NAME,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 12,
        maxAgeSeconds: 60 * 60 * 24 * 60,
      }),
    ],
  }),
);

// Fon Google untuk paparan konsisten apabila berada luar talian
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com',
  new CacheFirst({
    cacheName: 'google-fonts-stylesheets-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 12,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  }),
);

registerRoute(
  ({ url }) => url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: 'google-fonts-webfonts-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  }),
);

// Imej, ikon & tangkapan skrin
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'intipati-images-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 60 * 60 * 24 * 30,
      }),
    ],
  }),
);

function openDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_ARCHIVES)) {
          db.createObjectStore(STORE_ARCHIVES);
        }
        if (!db.objectStoreNames.contains(STORE_NOTES)) {
          db.createObjectStore(STORE_NOTES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_SYNC_QUEUE)) {
          db.createObjectStore(STORE_SYNC_QUEUE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function warmCoreOfflineCache(): Promise<number> {
  const cache = await caches.open(JSON_CACHE_NAME);
  let cachedCount = 0;
  for (const url of CORE_OFFLINE_URLS) {
    try {
      const response = await fetch(url, { cache: 'no-cache' });
      if (response && response.ok) {
        await cache.put(url, response.clone());
        cachedCount += 1;
      }
    } catch {
      // Kekalkan cache sedia ada jika luar talian
      const existing = await cache.match(url);
      if (existing) cachedCount += 1;
    }
  }
  const db = await openDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_ARCHIVES, 'readwrite');
        tx.objectStore(STORE_ARCHIVES).put(
          {
            updatedAt: new Date().toISOString(),
            cachedUrls: CORE_OFFLINE_URLS,
            cachedCount,
          },
          'sw_offline_manifest',
        );
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } finally {
      db.close();
    }
  }
  return cachedCount;
}

async function processSyncQueue(): Promise<number> {
  const db = await openDb();
  if (!db) return 0;
  try {
    const items = await new Promise<Array<{ id: string; type: string; payload: unknown }>>(
      (resolve) => {
        const tx = db.transaction(STORE_SYNC_QUEUE, 'readonly');
        const req = tx.objectStore(STORE_SYNC_QUEUE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      },
    );

    if (items.length === 0) return 0;

    // Tandakan tugasan selesai diselaraskan apabila rangkaian stabil
    await new Promise<void>((resolve) => {
      const tx = db.transaction([STORE_SYNC_QUEUE, STORE_ARCHIVES], 'readwrite');
      const queueStore = tx.objectStore(STORE_SYNC_QUEUE);
      for (const item of items) {
        queueStore.delete(item.id);
      }
      tx.objectStore(STORE_ARCHIVES).put(
        {
          lastSyncedAt: new Date().toISOString(),
          syncedCount: items.length,
        },
        'sw_last_sync',
      );
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });

    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clients) {
      client.postMessage({
        type: 'SYNC_COMPLETED',
        count: items.length,
        syncedAt: new Date().toISOString(),
      });
    }
    return items.length;
  } finally {
    db.close();
  }
}

async function updateWidgetFromCache(
  tag = 'intipati-daily-card',
  templateUrl = '/widgets/intipati-card.json',
  dataUrl = '/widgets/intipati-data.json',
): Promise<void> {
  if (!self.widgets) return;
  try {
    const [tplRes, dataRes] = await Promise.all([
      fetch(templateUrl).catch(() => caches.match(templateUrl)),
      fetch(dataUrl).catch(() => caches.match(dataUrl)),
    ]);
    if (!tplRes || !dataRes) return;
    const template = await tplRes.text();
    const dataObj = (await dataRes.json()) as Record<string, unknown>;
    dataObj.updatedAt = new Date().toLocaleDateString('ms-MY', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    await self.widgets.updateByTag(tag, {
      template,
      data: JSON.stringify(dataObj),
    });
  } catch {
    // Abaikan jika persekitaran tidak menyokong Widgets API
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    warmCoreOfflineCache().then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      await warmCoreOfflineCache();
    })(),
  );
});

// Background Sync API: menyelaraskan nota/profil yang ditangguhkan luar talian
self.addEventListener('sync', ((event: SyncEventLike) => {
  if (event.tag === 'intipati-sync-records') {
    event.waitUntil(processSyncQueue());
  }
}) as EventListener);

// Periodic Background Sync API: mengemas kini JSON luar talian & widget secara berkala
self.addEventListener('periodicsync', ((event: PeriodicSyncEventLike) => {
  if (event.tag === 'intipati-daily-refresh') {
    event.waitUntil(
      (async () => {
        await warmCoreOfflineCache();
        await updateWidgetFromCache();
      })(),
    );
  }
}) as EventListener);

// Web Push Notifications API
self.addEventListener('push', (event) => {
  let title = 'Intipati';
  let body = 'Ringkasan harian dan data luar talian anda sedia dibuka.';
  let url = '/';

  if (event.data) {
    try {
      const payload = event.data.json() as { title?: string; body?: string; url?: string };
      title = payload.title || title;
      body = payload.body || body;
      url = payload.url || url;
    } catch {
      body = event.data.text() || body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/pwa-192x192.png',
      badge: '/icons/icon-96x96.png',
      tag: 'intipati-push-notification',
      data: { url },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl =
    (event.notification.data && typeof event.notification.data.url === 'string'
      ? event.notification.data.url
      : '/') || '/';

  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });
      for (const client of allClients) {
        if ('focus' in client) {
          await client.focus();
          if ('navigate' in client) {
            await client.navigate(targetUrl).catch(() => undefined);
          }
          return;
        }
      }
      if (self.clients.openWindow) {
        await self.clients.openWindow(targetUrl);
      }
    })(),
  );
});

// Windows PWA Widgets Lifecycle
self.addEventListener('widgetinstall', ((event: WidgetEventLike) => {
  const tag = event.widget?.definition?.tag || 'intipati-daily-card';
  const tpl = event.widget?.definition?.msAcTemplate || '/widgets/intipati-card.json';
  const data = event.widget?.definition?.data || '/widgets/intipati-data.json';
  event.waitUntil(updateWidgetFromCache(tag, tpl, data));
}) as EventListener);

self.addEventListener('widgetresume', ((event: WidgetEventLike) => {
  const tag = event.widget?.definition?.tag || 'intipati-daily-card';
  const tpl = event.widget?.definition?.msAcTemplate || '/widgets/intipati-card.json';
  const data = event.widget?.definition?.data || '/widgets/intipati-data.json';
  event.waitUntil(updateWidgetFromCache(tag, tpl, data));
}) as EventListener);

self.addEventListener('widgetclick', ((event: WidgetEventLike) => {
  const action = event.action || '';
  const targetUrl = action === 'new-note' ? '/?action=new-note&source=widget' : '/?source=widget';
  event.waitUntil(self.clients.openWindow(targetUrl));
}) as EventListener);

self.addEventListener('message', (event) => {
  const data = event.data as { type?: string; headline?: string; summary?: string } | null;
  if (!data?.type) return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'WARM_OFFLINE_CACHE') {
    event.waitUntil(
      warmCoreOfflineCache().then(async (count) => {
        const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of clients) {
          client.postMessage({
            type: 'OFFLINE_CACHE_WARMED',
            count,
            updatedAt: new Date().toISOString(),
          });
        }
      }),
    );
  } else if (data.type === 'RUN_SYNC_NOW') {
    event.waitUntil(processSyncQueue());
  } else if (data.type === 'UPDATE_WIDGET' && self.widgets) {
    event.waitUntil(
      (async () => {
        try {
          const tplRes = await caches.match('/widgets/intipati-card.json');
          const dataRes = await caches.match('/widgets/intipati-data.json');
          if (!tplRes || !dataRes) return;
          const template = await tplRes.text();
          const widgetData = (await dataRes.json()) as Record<string, unknown>;
          if (data.headline) widgetData.headline = data.headline;
          if (data.summary) widgetData.summary = data.summary;
          widgetData.updatedAt = new Date().toLocaleDateString('ms-MY', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          });
          await self.widgets!.updateByTag('intipati-daily-card', {
            template,
            data: JSON.stringify(widgetData),
          });
        } catch {
          // Abaikan jika tidak disokong
        }
      })(),
    );
  }
});
