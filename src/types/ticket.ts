export type TicketStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Expert Assigned'
  | 'Response Sent'
  | 'Resolved'
  | 'Awaiting Expert Review'
  | 'Assigned'
  | 'Response Available'
  | 'Closed'
  | 'NEW'
  | 'ASSIGNED'
  | 'UNDER REVIEW'
  | 'RESPONSE SENT'
  | 'RESOLVED';

export type TicketPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  details: string;
}

export interface SupportTicket {
  id: string; // e.g. "KS-2026-8492"
  createdAt: string;
  updatedAt: string;
  status: TicketStatus;
  priority: TicketPriority;
  farmerName?: string;
  farmerPhone?: string; // Optional/masked
  state: string;
  district?: string;
  crop: string;
  category: 'Crop Disease' | 'Pest Infestation' | 'Soil & Nutrition' | 'Irrigation' | 'Government Scheme' | 'Emergency Advisory';
  language: string;
  farmerQuestion: string;
  conversationSummary: string;
  imageUrl?: string;
  aiPreliminaryObservations?: string;
  uncertaintyScore: number;
  escalationReason: string;
  farmerConsentGranted: boolean;
  assignedExpert?: {
    id: string;
    name: string;
    title: string;
    institution: string;
  };
  expertResponse?: {
    respondedAt: string;
    expertName: string;
    institution: string;
    officialDiagnosis: string;
    recommendedActions: string[];
    preventiveMeasures: string[];
    translatedResponse?: string;
    referenceDocs?: string[];
  };
  expertInternalNotes?: string;
  auditTrail: AuditLogEntry[];
}
