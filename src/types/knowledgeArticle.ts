/**
 * Type definitions for Agricultural Knowledge Articles and Background Sync
 */

export type ArticleCategory =
  | 'crop_disease'
  | 'pest_management'
  | 'nutrient_deficiency'
  | 'irrigation'
  | 'organic_farming'
  | 'government_scheme'
  | 'livestock';

export interface ChemicalOrBioDosage {
  name: string;
  type: 'biological' | 'chemical' | 'cultural';
  dosagePerLiter: string;
  dosagePerAcre: string;
  timing: string;
  waitingPeriodDays?: number; // Pre-harvest interval (PHI)
  safetyEquipment: string[];
}

export interface AgriKnowledgeArticle {
  id: string; // e.g., 'art-rice-chlorosis'
  title: string;
  nativeTitle: string; // Regional / Hindi title
  crop: string;
  category: ArticleCategory;
  categoryLabel: string;
  tags: string[];
  summary: string;
  symptoms: string[];
  diagnosticChecklist: string[];
  immediateFieldActions: string[];
  remedies: {
    cultural: string[];
    biological: string[];
    chemicalWithSafety: string[];
  };
  dosages: ChemicalOrBioDosage[];
  whyItWorks: string;
  icarCitation: string;
  lastUpdated: string;
  version: number;
  readingTimeMinutes: number;
  isOfflineCached?: boolean;
  cachedAt?: string;
  fileSizeBytes?: number;
}

export type SyncState = 'idle' | 'syncing' | 'completed' | 'error';

export interface KnowledgeSyncStatus {
  state: SyncState;
  totalAvailable: number;
  cachedCount: number;
  progressPercent: number;
  lastSyncedAt: string | null;
  storageUsageBytes: number;
  storageUsageFormatted: string;
  backgroundSyncSupported: boolean;
  periodicSyncSupported: boolean;
  autoSyncOnReconnect: boolean;
  errorMessage?: string | null;
  currentlySyncingTitle?: string | null;
}

export interface KnowledgeSyncResult {
  success: boolean;
  syncedCount: number;
  totalCount: number;
  bytesCached: number;
  syncedAt: string;
  error?: string;
}
