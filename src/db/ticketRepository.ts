/**
 * Unified Ticket Repository
 * Dual persistence engine bridging Server API (Express / Netlify Functions)
 * and local browser IndexedDB (KisanSahayakDB).
 */

import { SupportTicket, TicketStatus } from '../types/ticket';
import {
  getAllTicketsDB,
  getTicketByIdDB,
  saveTicketDB,
  saveBulkTicketsDB,
  updateTicketDB,
  enqueueOfflineAction,
  getOfflineQueue,
  removeQueueItem,
} from './kisanDatabase';
import { INITIAL_SEED_TICKETS } from '../config/seedTickets';

export const TICKET_EVENTS = {
  UPDATED: 'ks_tickets_updated',
};

// Dispatch change event to all subscribers in the current tab & cross-tabs
function notifyTicketsChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(TICKET_EVENTS.UPDATED));
  }
}

/**
 * Fetch all tickets with transparent server-first, IndexedDB-fallback strategy
 */
export async function getTickets(): Promise<SupportTicket[]> {
  try {
    const response = await fetch('/api/tickets', {
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      const serverTickets: SupportTicket[] = await response.json();
      if (Array.isArray(serverTickets) && serverTickets.length > 0) {
        // Dual-write into IndexedDB so it's fresh for offline access
        try {
          await saveBulkTicketsDB(serverTickets);
          localStorage.setItem('ks_last_db_sync', new Date().toISOString());
        } catch (dbErr) {
          console.warn('IndexedDB bulk cache sync error:', dbErr);
        }
        return serverTickets;
      }
    }
  } catch (netErr) {
    console.info('Backend API unreachable, falling back to local IndexedDB database:', netErr);
  }

  // Fallback to IndexedDB
  try {
    const localTickets = await getAllTicketsDB();
    if (localTickets.length > 0) {
      return localTickets;
    }
  } catch (idbErr) {
    console.warn('IndexedDB read error, using memory seeds:', idbErr);
  }

  return [...INITIAL_SEED_TICKETS];
}

/**
 * Get single ticket by ID
 */
export async function getTicketById(id: string): Promise<SupportTicket | null> {
  // First check local IndexedDB for immediate response
  try {
    const local = await getTicketByIdDB(id);
    if (local) return local;
  } catch (e) {
    // Continue to API
  }

  try {
    const response = await fetch(`/api/tickets/${encodeURIComponent(id)}`);
    if (response.ok) {
      const ticket: SupportTicket = await response.json();
      await saveTicketDB(ticket);
      return ticket;
    }
  } catch (err) {
    console.info('Server getTicketById failed, checking seed data:', err);
  }

  // Check initial seed tickets
  return INITIAL_SEED_TICKETS.find((t) => t.id === id) || null;
}

/**
 * Create a new support ticket with dual-write to server and IndexedDB
 */
export async function createTicket(ticketData: Partial<SupportTicket>): Promise<SupportTicket> {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const newId = ticketData.id || `KS-2026-${randomSuffix}`;

  const newTicket: SupportTicket = {
    id: newId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: (ticketData.status as TicketStatus) || 'Awaiting Expert Review',
    priority: ticketData.priority || ((ticketData.uncertaintyScore || 0) > 50 ? 'Critical' : 'High'),
    farmerName: ticketData.farmerName || 'Anonymous Farmer',
    farmerPhone: ticketData.farmerPhone || '+91 98765-XXXXX',
    state: ticketData.state || 'Pan-India',
    district: ticketData.district || 'Ludhiana',
    crop: ticketData.crop || 'Field Crop',
    category: ticketData.category || 'Crop Disease',
    language: ticketData.language || 'Hindi',
    farmerQuestion: ticketData.farmerQuestion || 'Crop health inquiry',
    conversationSummary: ticketData.conversationSummary || '',
    imageUrl: ticketData.imageUrl,
    aiPreliminaryObservations: ticketData.aiPreliminaryObservations || 'Pending certified expert review.',
    uncertaintyScore: ticketData.uncertaintyScore ?? 45,
    escalationReason: ticketData.escalationReason || 'Farmer consented to expert review.',
    farmerConsentGranted: Boolean(ticketData.farmerConsentGranted),
    auditTrail: [
      {
        id: `aud-${Date.now()}-1`,
        timestamp: new Date().toISOString(),
        actor: 'Farmer Interface',
        role: 'Farmer',
        action: 'Escalation Submitted',
        details: `Ticket created with consent in ${ticketData.language || 'Hindi'}. Dual-persisted to IndexedDB.`,
      },
    ],
  };

  // 1. Immediately save to IndexedDB so farmer never loses their submission
  try {
    await saveTicketDB(newTicket);
  } catch (dbErr) {
    console.warn('Failed to write new ticket to IndexedDB:', dbErr);
  }

  // 2. Attempt to send to Server API
  let serverAcknowledged = false;
  try {
    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTicket),
    });

    if (res.ok) {
      serverAcknowledged = true;
    }
  } catch (netErr) {
    console.info('Server API unreachable, queuing ticket for sync:', netErr);
  }

  // If server was unreachable, queue offline sync
  if (!serverAcknowledged) {
    try {
      await enqueueOfflineAction('CREATE_TICKET', newTicket);
    } catch (qErr) {
      console.warn('Failed to enqueue offline action:', qErr);
    }
  }

  notifyTicketsChanged();
  return newTicket;
}

/**
 * Update an existing ticket (e.g. expert diagnosis, status changes, internal notes)
 */
export async function updateTicket(
  id: string,
  updates: Partial<SupportTicket>,
  actorName = 'Dr. Gurpreet Singh (PAU)'
): Promise<SupportTicket> {
  let existing = await getTicketById(id);
  if (!existing) {
    throw new Error(`Ticket ${id} not found`);
  }

  const updated: SupportTicket = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  // Append audit trail entry
  let actionDetail = 'Ticket updated';
  if (updates.expertResponse) {
    actionDetail = 'Official expert diagnosis and recommendations formulated.';
  } else if (updates.status) {
    actionDetail = `Status changed to ${updates.status}`;
  }

  updated.auditTrail = [
    ...(existing.auditTrail || []),
    {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: actorName,
      role: 'Agricultural Expert',
      action: updates.status === 'Resolved' ? 'Case Resolved' : 'Expert Action',
      details: actionDetail,
    },
  ];

  // 1. Save to local IndexedDB immediately
  try {
    await saveTicketDB(updated);
  } catch (dbErr) {
    console.warn('IndexedDB update failed:', dbErr);
  }

  // 2. Send to Server API
  try {
    await fetch(`/api/tickets/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...updates,
        actorName,
      }),
    });
  } catch (netErr) {
    console.info('Server API unreachable during update, queuing in offline database:', netErr);
    await enqueueOfflineAction('UPDATE_TICKET', { id, updates, actorName });
  }

  notifyTicketsChanged();
  return updated;
}

/**
 * Synchronize any queued offline mutations with the server
 */
export async function syncQueuedDatabaseActions(): Promise<{ synced: number; remaining: number }> {
  try {
    const queue = await getOfflineQueue();
    if (queue.length === 0) return { synced: 0, remaining: 0 };

    let syncedCount = 0;
    for (const item of queue) {
      try {
        if (item.action === 'CREATE_TICKET') {
          const res = await fetch('/api/tickets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item.payload),
          });
          if (res.ok) {
            await removeQueueItem(item.id);
            syncedCount++;
          }
        } else if (item.action === 'UPDATE_TICKET') {
          const res = await fetch(`/api/tickets/${encodeURIComponent(item.payload.id)}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item.payload),
          });
          if (res.ok) {
            await removeQueueItem(item.id);
            syncedCount++;
          }
        }
      } catch (err) {
        console.warn('Failed to sync queue item:', item.id, err);
      }
    }

    notifyTicketsChanged();
    const remainingQueue = await getOfflineQueue();
    return { synced: syncedCount, remaining: remainingQueue.length };
  } catch (err) {
    console.warn('Sync queued actions error:', err);
    return { synced: 0, remaining: 0 };
  }
}
