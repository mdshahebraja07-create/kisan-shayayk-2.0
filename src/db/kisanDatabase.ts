/**
 * Kisan Sahayak AI - Persistent IndexedDB Engine
 * Compatible with Netlify, Progressive Web Apps (PWA), and offline-first field deployment.
 */

import { SupportTicket } from '../types/ticket';
import { INITIAL_SEED_TICKETS } from '../config/seedTickets';
import { AgriWeatherData } from '../types/weather';
import { AgriKnowledgeArticle } from '../types/knowledgeArticle';

export interface FarmerNote {
  id: string;
  title: string;
  crop: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface OfflineQueueItem {
  id: string;
  action: 'CREATE_TICKET' | 'UPDATE_TICKET' | 'SUBMIT_FEEDBACK';
  payload: any;
  timestamp: string;
  retryCount: number;
}

export interface DatabaseStats {
  ticketsCount: number;
  notesCount: number;
  weatherSnapshotsCount: number;
  offlineQueueCount: number;
  knowledgeArticlesCount: number;
  lastSyncedAt: string | null;
  databaseName: string;
  version: number;
}

const DB_NAME = 'KisanSahayakDB';
const DB_VERSION = 3;

export const STORES = {
  TICKETS: 'tickets',
  FARMER_NOTES: 'farmer_notes',
  WEATHER_SNAPSHOTS: 'weather_snapshots',
  OFFLINE_QUEUE: 'offline_queue',
  KNOWLEDGE_ARTICLES: 'knowledge_articles',
  METADATA: 'db_metadata',
} as const;

let dbInstance: IDBDatabase | null = null;
let dbInitPromise: Promise<IDBDatabase> | null = null;

/**
 * Open and initialize the IndexedDB instance with required object stores
 */
export function openKisanDB(): Promise<IDBDatabase> {
  if (dbInstance) {
    return Promise.resolve(dbInstance);
  }

  if (dbInitPromise) {
    return dbInitPromise;
  }

  dbInitPromise = new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this runtime environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // 1. Tickets Store
      if (!db.objectStoreNames.contains(STORES.TICKETS)) {
        const ticketStore = db.createObjectStore(STORES.TICKETS, { keyPath: 'id' });
        ticketStore.createIndex('status', 'status', { unique: false });
        ticketStore.createIndex('crop', 'crop', { unique: false });
        ticketStore.createIndex('priority', 'priority', { unique: false });
        ticketStore.createIndex('createdAt', 'createdAt', { unique: false });
        ticketStore.createIndex('district', 'district', { unique: false });
      }

      // 2. Farmer Field Notes Store
      if (!db.objectStoreNames.contains(STORES.FARMER_NOTES)) {
        const notesStore = db.createObjectStore(STORES.FARMER_NOTES, { keyPath: 'id' });
        notesStore.createIndex('crop', 'crop', { unique: false });
        notesStore.createIndex('createdAt', 'createdAt', { unique: false });
      }

      // 3. Weather Snapshots Store
      if (!db.objectStoreNames.contains(STORES.WEATHER_SNAPSHOTS)) {
        const weatherStore = db.createObjectStore(STORES.WEATHER_SNAPSHOTS, { keyPath: 'id' });
        weatherStore.createIndex('timestamp', 'timestamp', { unique: false });
        weatherStore.createIndex('district', 'district', { unique: false });
      }

      // 4. Offline Queue Store
      if (!db.objectStoreNames.contains(STORES.OFFLINE_QUEUE)) {
        const queueStore = db.createObjectStore(STORES.OFFLINE_QUEUE, { keyPath: 'id' });
        queueStore.createIndex('timestamp', 'timestamp', { unique: false });
        queueStore.createIndex('action', 'action', { unique: false });
      }

      // 5. Knowledge Articles Store (Background Sync & Field Cache)
      if (!db.objectStoreNames.contains(STORES.KNOWLEDGE_ARTICLES)) {
        const articleStore = db.createObjectStore(STORES.KNOWLEDGE_ARTICLES, { keyPath: 'id' });
        articleStore.createIndex('category', 'category', { unique: false });
        articleStore.createIndex('crop', 'crop', { unique: false });
        articleStore.createIndex('lastUpdated', 'lastUpdated', { unique: false });
      }

      // 6. Metadata Store
      if (!db.objectStoreNames.contains(STORES.METADATA)) {
        db.createObjectStore(STORES.METADATA, { keyPath: 'key' });
      }
    };

    request.onsuccess = async (event: Event) => {
      dbInstance = (event.target as IDBOpenDBRequest).result;

      // Auto-reconnect if connection closes unexpectedly
      dbInstance.onclose = () => {
        dbInstance = null;
        dbInitPromise = null;
      };

      // Populate initial seed tickets if store is empty
      try {
        await seedDefaultTicketsIfEmpty(dbInstance);
      } catch (seedErr) {
        console.warn('Initial seed verification notice:', seedErr);
      }

      resolve(dbInstance);
    };

    request.onerror = (event: Event) => {
      const error = (event.target as IDBOpenDBRequest).error;
      dbInitPromise = null;
      reject(error || new Error('Failed to open KisanSahayakDB'));
    };
  });

  return dbInitPromise;
}

/**
 * Seed initial tickets into the database if the tickets store is empty
 */
async function seedDefaultTicketsIfEmpty(db: IDBDatabase): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readonly');
    const store = tx.objectStore(STORES.TICKETS);
    const countReq = store.count();

    countReq.onsuccess = () => {
      if (countReq.result === 0) {
        // Store is empty, seed initial tickets
        const writeTx = db.transaction([STORES.TICKETS], 'readwrite');
        const writeStore = writeTx.objectStore(STORES.TICKETS);
        for (const ticket of INITIAL_SEED_TICKETS) {
          writeStore.put(ticket);
        }
        writeTx.oncomplete = () => resolve();
        writeTx.onerror = () => reject(writeTx.error);
      } else {
        resolve();
      }
    };

    countReq.onerror = () => reject(countReq.error);
  });
}

// ==========================================
// TICKET CRUD OPERATIONS
// ==========================================

export async function getAllTicketsDB(): Promise<SupportTicket[]> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readonly');
    const store = tx.objectStore(STORES.TICKETS);
    const req = store.getAll();

    req.onsuccess = () => {
      const tickets: SupportTicket[] = req.result || [];
      // Sort newest first
      tickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      resolve(tickets);
    };

    req.onerror = () => reject(req.error);
  });
}

export async function getTicketByIdDB(id: string): Promise<SupportTicket | null> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readonly');
    const store = tx.objectStore(STORES.TICKETS);
    const req = store.get(id);

    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function saveTicketDB(ticket: SupportTicket): Promise<SupportTicket> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readwrite');
    const store = tx.objectStore(STORES.TICKETS);
    const req = store.put(ticket);

    req.onsuccess = () => resolve(ticket);
    req.onerror = () => reject(req.error);
  });
}

export async function saveBulkTicketsDB(tickets: SupportTicket[]): Promise<void> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readwrite');
    const store = tx.objectStore(STORES.TICKETS);
    for (const ticket of tickets) {
      store.put(ticket);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function updateTicketDB(id: string, partial: Partial<SupportTicket>): Promise<SupportTicket> {
  const existing = await getTicketByIdDB(id);
  if (!existing) {
    throw new Error(`Ticket with ID ${id} not found in IndexedDB`);
  }

  const updated: SupportTicket = {
    ...existing,
    ...partial,
    updatedAt: new Date().toISOString(),
  };

  return saveTicketDB(updated);
}

export async function deleteTicketDB(id: string): Promise<void> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readwrite');
    const store = tx.objectStore(STORES.TICKETS);
    const req = store.delete(id);

    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// ==========================================
// FARMER NOTES CRUD
// ==========================================

export async function getAllNotesDB(): Promise<FarmerNote[]> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.FARMER_NOTES], 'readonly');
    const store = tx.objectStore(STORES.FARMER_NOTES);
    const req = store.getAll();

    req.onsuccess = () => {
      const notes: FarmerNote[] = req.result || [];
      notes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      resolve(notes);
    };

    req.onerror = () => reject(req.error);
  });
}

export async function saveNoteDB(note: FarmerNote): Promise<FarmerNote> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.FARMER_NOTES], 'readwrite');
    const store = tx.objectStore(STORES.FARMER_NOTES);
    const req = store.put(note);

    req.onsuccess = () => resolve(note);
    req.onerror = () => reject(req.error);
  });
}

// ==========================================
// OFFLINE QUEUE
// ==========================================

export async function enqueueOfflineAction(action: OfflineQueueItem['action'], payload: any): Promise<void> {
  const db = await openKisanDB();
  const queueItem: OfflineQueueItem = {
    id: `queue-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    action,
    payload,
    timestamp: new Date().toISOString(),
    retryCount: 0,
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.OFFLINE_QUEUE], 'readwrite');
    const store = tx.objectStore(STORES.OFFLINE_QUEUE);
    const req = store.put(queueItem);

    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function getOfflineQueue(): Promise<OfflineQueueItem[]> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.OFFLINE_QUEUE], 'readonly');
    const store = tx.objectStore(STORES.OFFLINE_QUEUE);
    const req = store.getAll();

    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

export async function removeQueueItem(id: string): Promise<void> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.OFFLINE_QUEUE], 'readwrite');
    const store = tx.objectStore(STORES.OFFLINE_QUEUE);
    const req = store.delete(id);

    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// ==========================================
// WEATHER SNAPSHOTS
// ==========================================

export async function saveWeatherSnapshotDB(weather: AgriWeatherData): Promise<void> {
  const db = await openKisanDB();
  const snapshot = {
    id: `snap-${weather.location.district}-${Date.now()}`,
    district: weather.location.district,
    state: weather.location.state,
    timestamp: new Date().toISOString(),
    data: weather,
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.WEATHER_SNAPSHOTS], 'readwrite');
    const store = tx.objectStore(STORES.WEATHER_SNAPSHOTS);
    const req = store.put(snapshot);

    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function getLatestWeatherSnapshotDB(district?: string): Promise<AgriWeatherData | null> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.WEATHER_SNAPSHOTS], 'readonly');
    const store = tx.objectStore(STORES.WEATHER_SNAPSHOTS);
    const req = store.getAll();

    req.onsuccess = () => {
      const snapshots: any[] = req.result || [];
      if (snapshots.length === 0) {
        resolve(null);
        return;
      }
      // Filter by district if requested
      const filtered = district
        ? snapshots.filter((s) => s.district?.toLowerCase() === district.toLowerCase())
        : snapshots;
      
      if (filtered.length === 0) {
        resolve(snapshots[snapshots.length - 1]?.data || null);
        return;
      }

      // Return the most recent snapshot
      filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      resolve(filtered[0]?.data || null);
    };

    req.onerror = () => reject(req.error);
  });
}

// ==========================================
// KNOWLEDGE ARTICLES (Background Sync & Field Cache)
// ==========================================

export async function saveKnowledgeArticleDB(article: AgriKnowledgeArticle): Promise<void> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.KNOWLEDGE_ARTICLES], 'readwrite');
    const store = tx.objectStore(STORES.KNOWLEDGE_ARTICLES);
    const req = store.put({
      ...article,
      isOfflineCached: true,
      cachedAt: new Date().toISOString(),
    });
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function saveBulkKnowledgeArticlesDB(articles: AgriKnowledgeArticle[]): Promise<void> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.KNOWLEDGE_ARTICLES], 'readwrite');
    const store = tx.objectStore(STORES.KNOWLEDGE_ARTICLES);
    const cachedAt = new Date().toISOString();
    for (const article of articles) {
      store.put({
        ...article,
        isOfflineCached: true,
        cachedAt,
      });
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllKnowledgeArticlesDB(): Promise<AgriKnowledgeArticle[]> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.KNOWLEDGE_ARTICLES], 'readonly');
    const store = tx.objectStore(STORES.KNOWLEDGE_ARTICLES);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

export async function getKnowledgeArticleByIdDB(id: string): Promise<AgriKnowledgeArticle | null> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.KNOWLEDGE_ARTICLES], 'readonly');
    const store = tx.objectStore(STORES.KNOWLEDGE_ARTICLES);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function clearKnowledgeArticlesDB(): Promise<void> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.KNOWLEDGE_ARTICLES], 'readwrite');
    const store = tx.objectStore(STORES.KNOWLEDGE_ARTICLES);
    const req = store.clear();
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// ==========================================
// DATABASE METADATA & STATS
// ==========================================

export async function getDatabaseStats(): Promise<DatabaseStats> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(
      [STORES.TICKETS, STORES.FARMER_NOTES, STORES.WEATHER_SNAPSHOTS, STORES.OFFLINE_QUEUE, STORES.KNOWLEDGE_ARTICLES],
      'readonly'
    );

    const ticketReq = tx.objectStore(STORES.TICKETS).count();
    const notesReq = tx.objectStore(STORES.FARMER_NOTES).count();
    const weatherReq = tx.objectStore(STORES.WEATHER_SNAPSHOTS).count();
    const queueReq = tx.objectStore(STORES.OFFLINE_QUEUE).count();
    const articlesReq = tx.objectStore(STORES.KNOWLEDGE_ARTICLES).count();

    tx.oncomplete = () => {
      resolve({
        ticketsCount: ticketReq.result || 0,
        notesCount: notesReq.result || 0,
        weatherSnapshotsCount: weatherReq.result || 0,
        offlineQueueCount: queueReq.result || 0,
        knowledgeArticlesCount: articlesReq.result || 0,
        lastSyncedAt: localStorage.getItem('ks_last_db_sync') || new Date().toISOString(),
        databaseName: DB_NAME,
        version: DB_VERSION,
      });
    };

    tx.onerror = () => reject(tx.error);
  });
}

// ==========================================
// BACKUP EXPORT & IMPORT
// ==========================================

export async function exportDatabaseDump(): Promise<string> {
  const db = await openKisanDB();
  const tickets = await getAllTicketsDB();
  const notes = await getAllNotesDB();
  const queue = await getOfflineQueue();

  const dump = {
    exportedAt: new Date().toISOString(),
    version: DB_VERSION,
    databaseName: DB_NAME,
    data: {
      tickets,
      notes,
      offlineQueue: queue,
    },
  };

  return JSON.stringify(dump, null, 2);
}

export async function importDatabaseDump(jsonString: string): Promise<{ ticketsRestored: number }> {
  const dump = JSON.parse(jsonString);
  if (!dump.data || !Array.isArray(dump.data.tickets)) {
    throw new Error('Invalid database backup format. Missing tickets payload.');
  }

  const tickets: SupportTicket[] = dump.data.tickets;
  await saveBulkTicketsDB(tickets);

  if (Array.isArray(dump.data.notes)) {
    for (const note of dump.data.notes) {
      await saveNoteDB(note);
    }
  }

  localStorage.setItem('ks_last_db_sync', new Date().toISOString());
  return { ticketsRestored: tickets.length };
}

/**
 * Reset tickets table to the default certified ICAR seed data
 */
export async function resetDatabaseToSeed(): Promise<number> {
  const db = await openKisanDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORES.TICKETS], 'readwrite');
    const store = tx.objectStore(STORES.TICKETS);
    store.clear();

    for (const ticket of INITIAL_SEED_TICKETS) {
      store.put(ticket);
    }

    tx.oncomplete = () => {
      localStorage.setItem('ks_last_db_sync', new Date().toISOString());
      resolve(INITIAL_SEED_TICKETS.length);
    };

    tx.onerror = () => reject(tx.error);
  });
}
