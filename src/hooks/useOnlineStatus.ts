import { useState, useEffect, useCallback } from 'react';
import { syncQueuedOfflineTickets, getQueuedOfflineTickets } from '../utils/offlineStorage';

export interface OnlineStatusState {
  isOnline: boolean;
  wasOffline: boolean;
  queuedTicketsCount: number;
  lastSyncResult: { synced: number; remaining: number } | null;
  manualSync: () => Promise<void>;
  dismissReconnectedBanner: () => void;
}

export function useOnlineStatus(): OnlineStatusState {
  const [isOnline, setIsOnline] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' ? navigator.onLine : true;
  });
  const [wasOffline, setWasOffline] = useState<boolean>(false);
  const [queuedTicketsCount, setQueuedTicketsCount] = useState<number>(() => {
    return typeof window !== 'undefined' ? getQueuedOfflineTickets().length : 0;
  });
  const [lastSyncResult, setLastSyncResult] = useState<{ synced: number; remaining: number } | null>(null);

  const performSync = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      try {
        const result = await syncQueuedOfflineTickets();
        setQueuedTicketsCount(result.remaining);
        if (result.synced > 0) {
          setLastSyncResult(result);
        }
      } catch (err) {
        console.warn('Sync error:', err);
      }
    }
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setWasOffline(true);
      performSync();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setQueuedTicketsCount(getQueuedOfflineTickets().length);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial check of queued tickets
    setQueuedTicketsCount(getQueuedOfflineTickets().length);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [performSync]);

  const dismissReconnectedBanner = useCallback(() => {
    setWasOffline(false);
  }, []);

  return {
    isOnline,
    wasOffline,
    queuedTicketsCount,
    lastSyncResult,
    manualSync: performSync,
    dismissReconnectedBanner,
  };
}
