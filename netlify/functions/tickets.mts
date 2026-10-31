import { INITIAL_SEED_TICKETS } from '../../src/config/seedTickets';
import { SupportTicket } from '../../src/types/ticket';

export type NetlifyContext = Record<string, any>;

// In-memory tickets store for Netlify serverless invocation
let serverlessTickets: SupportTicket[] = [...INITIAL_SEED_TICKETS];

export default async (req: Request, context?: NetlifyContext) => {
  const url = new URL(req.url);
  const method = req.method;

  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  // Parse path to check if specific ID was requested
  const pathParts = url.pathname.split('/').filter(Boolean);
  const ticketIdParam = pathParts[pathParts.length - 1];
  const isSpecificId = ticketIdParam && ticketIdParam.startsWith('KS-');

  try {
    // 1. GET ALL or SINGLE TICKET
    if (method === 'GET') {
      if (isSpecificId) {
        const ticket = serverlessTickets.find((t) => t.id === ticketIdParam);
        if (!ticket) {
          return new Response(JSON.stringify({ error: 'Ticket not found' }), {
            status: 404,
            headers,
          });
        }
        return new Response(JSON.stringify(ticket), { status: 200, headers });
      }

      // Filter query parameters
      let filtered = [...serverlessTickets];
      const crop = url.searchParams.get('crop');
      const status = url.searchParams.get('status');
      if (crop) {
        filtered = filtered.filter((t) => t.crop.toLowerCase().includes(crop.toLowerCase()));
      }
      if (status) {
        filtered = filtered.filter((t) => t.status === status);
      }

      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      return new Response(JSON.stringify(filtered), { status: 200, headers });
    }

    // 2. CREATE TICKET
    if (method === 'POST') {
      const body = await req.json();
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const newId = body.id || `KS-2026-${randomSuffix}`;

      const newTicket: SupportTicket = {
        id: newId,
        createdAt: body.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: body.status || 'Awaiting Expert Review',
        priority: body.priority || ((body.uncertaintyScore || 0) > 50 ? 'Critical' : 'High'),
        farmerName: body.farmerName || 'Anonymous Farmer',
        farmerPhone: body.farmerPhone || '+91 98765-XXXXX',
        state: body.state || 'Pan-India',
        district: body.district || 'Ludhiana',
        crop: body.crop || 'Field Crop',
        category: body.category || 'Crop Disease',
        language: body.language || 'Hindi',
        farmerQuestion: body.farmerQuestion || 'Unspecified crop issue',
        conversationSummary: body.conversationSummary || '',
        imageUrl: body.imageUrl,
        aiPreliminaryObservations: body.aiPreliminaryObservations || 'Pending agronomist review.',
        uncertaintyScore: body.uncertaintyScore || 45,
        escalationReason: body.escalationReason || 'Farmer requested review.',
        farmerConsentGranted: Boolean(body.farmerConsentGranted),
        auditTrail: body.auditTrail || [
          {
            id: `aud-${Date.now()}`,
            timestamp: new Date().toISOString(),
            actor: 'Netlify Edge',
            role: 'Serverless Function',
            action: 'Ticket Created',
            details: 'Processed through Netlify serverless deployment.',
          },
        ],
      };

      serverlessTickets.unshift(newTicket);
      return new Response(JSON.stringify(newTicket), { status: 201, headers });
    }

    // 3. PATCH TICKET
    if (method === 'PATCH') {
      const body = await req.json();
      const targetId = isSpecificId ? ticketIdParam : body.id;
      const index = serverlessTickets.findIndex((t) => t.id === targetId);

      if (index === -1) {
        return new Response(JSON.stringify({ error: 'Ticket not found' }), {
          status: 404,
          headers,
        });
      }

      const existing = serverlessTickets[index];
      const updated: SupportTicket = {
        ...existing,
        ...body,
        updatedAt: new Date().toISOString(),
      };

      serverlessTickets[index] = updated;
      return new Response(JSON.stringify(updated), { status: 200, headers });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers,
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error?.message || 'Serverless error' }), {
      status: 500,
      headers,
    });
  }
};
