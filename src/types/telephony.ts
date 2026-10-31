export interface HelplineCallSession {
  callId: string;
  callerNumber: string;
  detectedLanguage: string;
  selectedLanguage: string;
  ivrStep: 'LANGUAGE_SELECT' | 'PROBLEM_DESCRIPTION' | 'AI_TRIAGE' | 'ESCALATION_CHECK' | 'SMS_DISPATCH' | 'EXPERT_TRANSFER';
  transcript: string[];
  associatedTicketId?: string;
  callDurationSeconds: number;
  status: 'In-Progress' | 'Completed' | 'Transferred_To_Expert' | 'SMS_Upload_Link_Sent';
}

export interface SmsDispatchRecord {
  smsId: string;
  recipientPhone: string;
  ticketId: string;
  messageText: string;
  uploadLink: string;
  tokenExpiresAt: string;
  delivered: boolean;
  timestamp: string;
}
