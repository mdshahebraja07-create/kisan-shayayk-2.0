import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  WifiOff,
  Wifi,
  DownloadCloud,
  CheckCircle2,
  RefreshCw,
  Search,
  BookOpen,
  ShieldCheck,
  Clock,
  Sparkles,
  Layers,
  FileText,
  AlertTriangle,
  ChevronRight,
  HardDrive,
  Trash2,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import {
  AgriKnowledgeArticle,
  KnowledgeSyncStatus,
  ArticleCategory,
} from '../types/knowledgeArticle';
import {
  backgroundSyncService,
  KNOWLEDGE_SYNC_EVENTS,
} from '../services/backgroundSyncService';
import { LanguageConfig } from '../types/languages';

interface OfflineKnowledgeHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageConfig;
  onAskAIAboutArticle?: (article: AgriKnowledgeArticle) => void;
  onOpenEscalationModal?: (summary: string) => void;
  onConsultAIInChat?: (query: string) => void;
}

export const OfflineKnowledgeHubModal: React.FC<OfflineKnowledgeHubModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onAskAIAboutArticle,
  onOpenEscalationModal,
  onConsultAIInChat,
}) => {
  const [syncStatus, setSyncStatus] = useState<KnowledgeSyncStatus>(
    backgroundSyncService.getSyncStatus()
  );
  const [articles, setArticles] = useState<AgriKnowledgeArticle[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<AgriKnowledgeArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  // Subscribe to background sync status changes
  useEffect(() => {
    backgroundSyncService.initialize();
    const unsubscribe = backgroundSyncService.onStatusChange((newStatus) => {
      setSyncStatus(newStatus);
    });

    const handleArticlesUpdated = () => {
      loadArticles();
    };

    const handleOnlineStatusChange = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener(KNOWLEDGE_SYNC_EVENTS.ARTICLES_UPDATED, handleArticlesUpdated);
    window.addEventListener('online', handleOnlineStatusChange);
    window.addEventListener('offline', handleOnlineStatusChange);

    loadArticles();

    return () => {
      unsubscribe();
      window.removeEventListener(KNOWLEDGE_SYNC_EVENTS.ARTICLES_UPDATED, handleArticlesUpdated);
      window.removeEventListener('online', handleOnlineStatusChange);
      window.removeEventListener('offline', handleOnlineStatusChange);
    };
  }, []);

  // Reload filtered articles
  const loadArticles = async () => {
    const list = await backgroundSyncService.getCachedArticles({
      category: selectedCategory,
      search: searchQuery,
    });
    setArticles(list);
    if (!selectedArticle && list.length > 0) {
      setSelectedArticle(list[0]);
    } else if (selectedArticle) {
      const refreshed = list.find((a) => a.id === selectedArticle.id);
      if (refreshed) setSelectedArticle(refreshed);
    }
  };

  useEffect(() => {
    loadArticles();
  }, [selectedCategory, searchQuery]);

  // Handle manual sync button
  const handleTriggerSync = async () => {
    await backgroundSyncService.syncAllArticles({ force: true });
    loadArticles();
  };

  // Handle clear cache
  const handleClearCache = async () => {
    if (window.confirm('Clear all cached offline articles from device storage?')) {
      await backgroundSyncService.clearOfflineCache();
      loadArticles();
    }
  };

  if (!isOpen) return null;

  const categories: { id: ArticleCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Field Guides' },
    { id: 'crop_disease', label: 'Crop Diseases' },
    { id: 'pest_management', label: 'Pest Management' },
    { id: 'nutrient_deficiency', label: 'Soil & Nutrition' },
    { id: 'organic_farming', label: 'Natural / Organic' },
    { id: 'government_scheme', label: 'Govt Schemes' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Top Header Bar */}
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-emerald-200 border border-white/15">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                  Offline Field Knowledge Hub
                </h2>
                <span className="text-xs bg-emerald-700/80 text-emerald-100 px-2.5 py-0.5 rounded-full font-bold">
                  रिमोट फील्ड गाइड
                </span>
              </div>
              <p className="text-xs text-emerald-200/80">
                Background cached ICAR packages of practice — access in remote fields without cellular data
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Online / Offline status badge */}
            <div
              className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center space-x-1.5 ${
                isOnline
                  ? 'bg-emerald-800/80 text-emerald-100 border border-emerald-700'
                  : 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
              }`}
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5 text-amber-300" />}
              <span>{isOnline ? 'Online Sync Active' : 'Offline Field Mode'}</span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sync Controls & Storage Status Bar */}
        <div className="px-6 py-3.5 bg-stone-50 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center space-x-1.5 text-stone-700 font-bold">
              <HardDrive className="w-4 h-4 text-emerald-700" />
              <span>Offline Storage:</span>
              <span className="text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md font-mono">
                {syncStatus.cachedCount} / {syncStatus.totalAvailable} Guides ({syncStatus.storageUsageFormatted})
              </span>
            </div>

            {syncStatus.lastSyncedAt && (
              <span className="text-stone-500 text-[11px] flex items-center space-x-1">
                <Clock className="w-3 h-3 text-stone-400" />
                <span>Last updated: {new Date(syncStatus.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </span>
            )}

            {syncStatus.backgroundSyncSupported && (
              <span className="hidden md:inline-flex items-center space-x-1 text-[11px] text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Service Worker Background Sync Active</span>
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {/* Auto-Sync on Reconnect Toggle */}
            <label className="flex items-center space-x-1.5 text-[11px] font-semibold text-stone-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={syncStatus.autoSyncOnReconnect}
                onChange={(e) => backgroundSyncService.setAutoSyncOnReconnect(e.target.checked)}
                className="rounded text-emerald-700 focus:ring-emerald-500 cursor-pointer"
              />
              <span className="hidden sm:inline">Auto-sync on reconnect</span>
              <span className="sm:hidden">Auto-sync</span>
            </label>

            {/* Sync Now Button */}
            <button
              onClick={handleTriggerSync}
              disabled={syncStatus.state === 'syncing'}
              className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white rounded-xl font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncStatus.state === 'syncing' ? 'animate-spin' : ''}`} />
              <span>
                {syncStatus.state === 'syncing'
                  ? `Syncing (${syncStatus.progressPercent}%)...`
                  : 'Sync All Field Guides'}
              </span>
            </button>

            {/* Clear Storage */}
            {syncStatus.cachedCount > 0 && (
              <button
                onClick={handleClearCache}
                className="p-1.5 text-stone-500 hover:text-red-700 hover:bg-stone-200/80 rounded-xl transition-colors cursor-pointer"
                title="Clear cached articles to free space"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sync Progress Bar (Active when syncing) */}
        {syncStatus.state === 'syncing' && (
          <div className="w-full bg-emerald-100 h-1.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-full transition-all duration-150"
              style={{ width: `${syncStatus.progressPercent}%` }}
            />
          </div>
        )}

        {/* Main Content Area: Left Catalog List & Right Full Reader */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
          {/* Left Column: Search & Article List (4 cols) */}
          <div className="lg:col-span-5 flex flex-col h-full bg-stone-50/50 overflow-hidden">
            {/* Search Input */}
            <div className="p-3.5 border-b border-stone-200 bg-white space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search crop, disease, pest, or fertilizer..."
                  className="w-full pl-9 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar py-0.5 text-[11px]">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-emerald-800 text-white shadow-2xs'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {articles.length > 0 ? (
                articles.map((art) => {
                  const isSelected = selectedArticle?.id === art.id;
                  return (
                    <div
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all space-y-1.5 ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-500/30'
                          : 'border-stone-200 bg-white hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                          {art.crop}
                        </span>
                        <div className="flex items-center space-x-1 text-[10px] text-stone-500 font-medium">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Offline Ready</span>
                        </div>
                      </div>

                      <h4 className="font-bold text-xs text-stone-900 leading-snug">
                        {art.title}
                      </h4>
                      <p className="text-[11px] text-emerald-900/80 font-medium font-hindi line-clamp-1">
                        {art.nativeTitle}
                      </p>

                      <p className="text-[11px] text-stone-600 line-clamp-2 leading-relaxed">
                        {art.summary}
                      </p>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-stone-400 space-y-2">
                  <BookOpen className="w-8 h-8 mx-auto text-stone-300" />
                  <p className="text-xs">No cached guides match your search query.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Complete Offline Article Reader (7 cols) */}
          <div className="lg:col-span-7 flex flex-col h-full bg-white overflow-hidden">
            {selectedArticle ? (
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                {/* Article Header & Citation */}
                <div className="space-y-2 border-b border-stone-100 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        {selectedArticle.crop}
                      </span>
                      <span className="text-xs text-stone-400">•</span>
                      <span className="text-xs text-stone-600 font-semibold">
                        {selectedArticle.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 text-[11px] text-stone-500">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      <span>{selectedArticle.readingTimeMinutes} min field read</span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 tracking-tight leading-snug">
                    {selectedArticle.title}
                  </h3>
                  <p className="text-sm font-semibold text-emerald-800 font-hindi">
                    {selectedArticle.nativeTitle}
                  </p>

                  <div className="flex items-center space-x-2 text-[11px] text-stone-600 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span><strong>Verified ICAR Grounding:</strong> {selectedArticle.icarCitation}</span>
                  </div>
                </div>

                {/* Summary */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
                  {selectedArticle.summary}
                </div>

                {/* Visible Symptoms */}
                {selectedArticle.symptoms && selectedArticle.symptoms.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider flex items-center space-x-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Field Symptoms & Visual Clues</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs text-stone-700">
                      {selectedArticle.symptoms.map((sym, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Diagnostic Checklist */}
                {selectedArticle.diagnosticChecklist && selectedArticle.diagnosticChecklist.length > 0 && (
                  <div className="space-y-2 p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
                    <h4 className="font-bold text-xs text-stone-900 flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Diagnostic Checklist Before Spraying</span>
                    </h4>
                    <div className="space-y-1.5 text-xs text-stone-700">
                      {selectedArticle.diagnosticChecklist.map((item, idx) => (
                        <label key={idx} className="flex items-start space-x-2 cursor-pointer">
                          <input type="checkbox" className="mt-0.5 rounded text-emerald-700 focus:ring-emerald-500" />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Immediate Field Actions */}
                {selectedArticle.immediateFieldActions && selectedArticle.immediateFieldActions.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">
                      Immediate Cultural & First-Aid Steps
                    </h4>
                    <ul className="space-y-1 text-xs text-stone-700">
                      {selectedArticle.immediateFieldActions.map((act, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Scientific Remedies Breakdown */}
                <div className="space-y-3 pt-2 border-t border-stone-100">
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">
                    Scientific Treatment Protocol (ICAR Package)
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {/* Cultural */}
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                      <span className="font-bold text-stone-800 flex items-center space-x-1">
                        <span>🌾 Cultural & Soil Management</span>
                      </span>
                      <ul className="space-y-1 text-[11px] text-stone-600">
                        {selectedArticle.remedies.cultural.map((c, i) => (
                          <li key={i}>• {c}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Biological */}
                    <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200 space-y-1.5">
                      <span className="font-bold text-emerald-950 flex items-center space-x-1">
                        <span>🍃 Biological & Organic Controls</span>
                      </span>
                      <ul className="space-y-1 text-[11px] text-emerald-900">
                        {selectedArticle.remedies.biological.map((b, i) => (
                          <li key={i}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Verified Dosages & Safety Table */}
                {selectedArticle.dosages && selectedArticle.dosages.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">
                      Verified Dosages & Farmer Safety Equipment
                    </h4>
                    <div className="space-y-2">
                      {selectedArticle.dosages.map((dose, idx) => (
                        <div key={idx} className="p-3 bg-amber-50/60 border border-amber-200 rounded-xl text-xs space-y-1">
                          <div className="flex items-center justify-between font-bold text-amber-950">
                            <span>{dose.name}</span>
                            <span className="text-[10px] bg-amber-100 px-2 py-0.5 rounded-full text-amber-900">
                              {dose.type.toUpperCase()}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-700 pt-1">
                            <div><strong>Dose / Liter:</strong> {dose.dosagePerLiter}</div>
                            <div><strong>Dose / Acre:</strong> {dose.dosagePerAcre}</div>
                          </div>
                          <div className="text-[11px] text-stone-600">
                            <strong>Spraying Timing:</strong> {dose.timing}
                          </div>
                          {dose.waitingPeriodDays && (
                            <div className="text-[11px] text-red-800 font-bold">
                              ⚠️ Pre-Harvest Waiting Period (PHI): {dose.waitingPeriodDays} Days
                            </div>
                          )}
                          <div className="text-[11px] text-amber-900">
                            <strong>Mandatory Safety Gear:</strong> {dose.safetyEquipment.join(', ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Why It Works Scientific Explanation */}
                <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 text-xs space-y-1">
                  <span className="font-bold text-stone-900">Why This Recommendation Works:</span>
                  <p className="text-stone-700 leading-relaxed">
                    {selectedArticle.whyItWorks}
                  </p>
                </div>

                {/* Bottom Action CTAs */}
                <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="text-[11px] text-stone-500 font-medium">
                    National Kisan Call Center: <strong>1800-180-1551</strong> (Toll Free)
                  </div>

                  <div className="flex items-center space-x-2">
                    {(onAskAIAboutArticle || onConsultAIInChat) && (
                      <button
                        onClick={() => {
                          if (onAskAIAboutArticle) {
                            onAskAIAboutArticle(selectedArticle);
                          } else if (onConsultAIInChat) {
                            const biologicalStep = selectedArticle.remedies.biological[0] || selectedArticle.summary;
                            onConsultAIInChat(`Please advise on ${selectedArticle.crop} issue: ${selectedArticle.title}. Recommended ICAR management: ${biologicalStep}`);
                          }
                          onClose();
                        }}
                        className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Ask AI in Chat</span>
                      </button>
                    )}

                    {onOpenEscalationModal && (
                      <button
                        onClick={() => {
                          onOpenEscalationModal(`${selectedArticle.crop}: ${selectedArticle.title}`);
                          onClose();
                        }}
                        className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <span>Talk to KVK Expert</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-stone-400 space-y-3">
                <BookOpen className="w-12 h-12 text-stone-300" />
                <h3 className="font-bold text-sm text-stone-700">Select an Article to Read Offline</h3>
                <p className="text-xs text-stone-500 max-w-sm">
                  All articles are cached into your browser IndexedDB storage and remain 100% accessible in remote farm locations without cellular data.
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
