import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { cacheArchiveData, enqueueSyncTask, type SyncQueueItem } from './indexedDb';
import matrixArcana1_11 from '../data/matrixArcana1_11.json';
import matrixArcana12_22 from '../data/matrixArcana12_22.json';
import matrixZones from '../data/matrixZones.json';
import patiRahsia from '../data/patiRahsia.json';
import primbonAdammakna from '../data/primbonAdammakna.json';
import zodiakData from '../data/zodiak_data.json';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface ServiceWorkerSyncRegistration extends ServiceWorkerRegistration {
  sync?: {
    register: (tag: string) => Promise<void>;
  };
  periodicSync?: {
    register: (tag: string, options: { minInterval: number }) => Promise<void>;
  };
}

export const SYNC_TAG_RECORDS = 'intipati-sync-records';
export const PERIODIC_SYNC_TAG_DAILY = 'intipati-daily-refresh';

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: tabbed)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export async function seedBundledJsonToIndexedDb(): Promise<number> {
  const archives: Array<[string, unknown]> = [
    ['json_matrix_arcana_1_11', matrixArcana1_11],
    ['json_matrix_arcana_12_22', matrixArcana12_22],
    ['json_matrix_zones', matrixZones],
    ['json_pati_rahsia', patiRahsia],
    ['json_primbon_adammakna', primbonAdammakna],
    ['json_zodiak_data', zodiakData],
  ];

  await Promise.all(archives.map(([key, data]) => cacheArchiveData(key, data)));

  // Cuba simpan salinan arkib JSON besar ke IndexedDB (jika telah dimuat turun / dalam cache SW)
  try {
    const res = await fetch('/assets/aistudio/Pati_Rahsia_Lengkap__1__cc756be0.json');
    if (res.ok) {
      const fullJson = await res.json();
      await cacheArchiveData('json_pati_rahsia_lengkap', fullJson);
      return archives.length + 1;
    }
  } catch {
    // Jika luar talian dan belum dimuat turun, kekalkan 6 arkib JSON terbenam
  }

  return archives.length;
}

export async function requestBackgroundSync(
  type: SyncQueueItem['type'],
  payload: unknown,
): Promise<boolean> {
  await enqueueSyncTask(type, payload);
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return false;
  }
  try {
    const reg = (await navigator.serviceWorker.ready) as ServiceWorkerSyncRegistration;
    if (reg.sync) {
      await reg.sync.register(SYNC_TAG_RECORDS);
      return true;
    }
    if (navigator.onLine && reg.active) {
      reg.active.postMessage({ type: 'RUN_SYNC_NOW' });
      return true;
    }
  } catch {
    // Abaikan jika pelayar tidak menyokong Background Sync API
  }
  return false;
}

export async function registerPeriodicSync(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return false;
  }
  try {
    const reg = (await navigator.serviceWorker.ready) as ServiceWorkerSyncRegistration;
    if (!reg.periodicSync) return false;
    if ('permissions' in navigator) {
      const status = await navigator.permissions.query({
        name: 'periodic-background-sync' as PermissionName,
      });
      if (status.state !== 'granted') return false;
    }
    await reg.periodicSync.register(PERIODIC_SYNC_TAG_DAILY, {
      minInterval: 24 * 60 * 60 * 1000,
    });
    return true;
  } catch {
    return false;
  }
}

export async function requestNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  return Notification.requestPermission();
}

export async function sendLocalPushPreview(
  title = 'Intipati — Sedia Luar Talian',
  body = 'Data JSON & IndexedDB anda sedia digunakan walaupun tanpa internet.',
  url = '/',
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  const perm = await requestNotificationPermission();
  if (perm !== 'granted') return false;
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, {
        body,
        icon: '/pwa-192x192.png',
        badge: '/icons/icon-96x96.png',
        tag: 'intipati-local-notification',
        data: { url },
      });
      return true;
    }
    new Notification(title, { body, icon: '/pwa-192x192.png' });
    return true;
  } catch {
    return false;
  }
}

export async function warmAllOfflineAssets(): Promise<{
  seededCount: number;
  swNotified: boolean;
}> {
  const seededCount = await seedBundledJsonToIndexedDb();
  let swNotified = false;
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      if (reg.active) {
        reg.active.postMessage({ type: 'WARM_OFFLINE_CACHE' });
        swNotified = true;
      }
    } catch {
      // Abaikan
    }
  }
  return { seededCount, swNotified };
}

export function postWidgetSummary(headline: string, summary: string): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker.ready
    .then((reg) => {
      reg.active?.postMessage({ type: 'UPDATE_WIDGET', headline, summary });
    })
    .catch(() => undefined);
}

export function initPWAServiceWorker(callbacks?: {
  onOfflineReady?: () => void;
  onNeedRefresh?: () => void;
}): () => void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return () => undefined;
  }

  const updateSW = registerSW({
    immediate: true,
    onOfflineReady() {
      callbacks?.onOfflineReady?.();
      registerPeriodicSync().catch(() => undefined);
    },
    onNeedRefresh() {
      callbacks?.onNeedRefresh?.();
    },
  });

  // Sejukkan arkib JSON ke dalam IndexedDB secara senyap di latar belakang
  seedBundledJsonToIndexedDb().catch(() => undefined);

  return () => {
    void updateSW;
  };
}
