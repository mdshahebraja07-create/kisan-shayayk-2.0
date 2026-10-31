export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  sender: 'farmer' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  language: string;
  imageUrl?: string;
  cropDetails?: {
    cropName?: string;
    partAffected?: string;
    duration?: string;
  };
  audioUrl?: string;
  uncertaintyScore?: number; // 0 - 100
  requiresEscalation?: boolean;
  escalationReason?: string;
  groundingSources?: GroundingSource[];
  suggestedFollowUps?: string[];
  keySteps?: string[];
  ticketCreatedId?: string;
  isPreliminaryImageAnalysis?: boolean;
}

export interface CropAnalysisResult {
  preliminaryAssessment: string;
  disclaimer: string;
  cropName: string;
  partAffected?: string;
  visualObservations: string[];
  possibleCauses: string[];
  confidenceLevel: 'Low' | 'Moderate' | 'High';
  uncertaintyScore: number;
  safePreliminaryActions: string[];
  recommendedActions?: string[];
  preventiveMeasures?: string[];
  referenceMaterial?: string;
  questionsForFarmer: string[];
  recommendedEscalation: boolean;
  escalationReason: string;
  rawExplanation: string;
}
