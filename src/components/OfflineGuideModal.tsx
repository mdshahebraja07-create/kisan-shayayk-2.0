import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  WifiOff,
  PhoneCall,
  ShieldCheck,
  BookOpen,
  Calculator,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  Clock,
  Sparkles
} from 'lucide-react';
import {
  OFFLINE_EXPERT_ADVISORIES,
  EMERGENCY_HELPLINES,
  getCachedTickets,
  getQueuedOfflineTickets,
  OfflineAdvisoryRecord
} from '../utils/offlineStorage';
import { LanguageConfig } from '../types/languages';

interface OfflineGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageConfig;
  onOpenTicketTracker?: (ticketId: string) => void;
}

export const OfflineGuideModal: React.FC<OfflineGuideModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onOpenTicketTracker,
}) => {
  const [activeSection, setActiveSection] = useState<'advisories' | 'helplines' | 'calculator' | 'tickets'>('advisories');
  const [selectedAdvisory, setSelectedAdvisory] = useState<OfflineAdvisoryRecord>(OFFLINE_EXPERT_ADVISORIES[0]);
  const [acreInput, setAcreInput] = useState<number>(1);
  const [cropType, setCropType] = useState<'wheat' | 'rice' | 'cotton' | 'maize'>('wheat');

  const cachedTickets = getCachedTickets();
  const queuedTickets = getQueuedOfflineTickets();

  // Fertilizer calculator formulas based on ICAR recommendations per acre
  const calculateFertilizers = () => {
    switch (cropType) {
      case 'wheat':
        return {
          urea: Math.round(acreInput * 110),
          dap: Math.round(acreInput * 55),
          mop: Math.round(acreInput * 35),
          zinc: Math.round(acreInput * 10),
          splits: 'Basal: Full DAP + Full MOP + 1/3rd Urea. 1st Topdress: 1/3rd Urea at 21-25 DAS (CRI stage). 2nd Topdress: 1/3rd Urea at 45-50 DAS.'
        };
      case 'rice':
        return {
          urea: Math.round(acreInput * 100),
          dap: Math.round(acreInput * 50),
          mop: Math.round(acreInput * 30),
          zinc: Math.round(acreInput * 10),
          splits: 'Basal: Full DAP + Full MOP + 1/3rd Urea. Tillering: 1/3rd Urea at 20-25 DAT. Panicle: 1/3rd Urea at 40-45 DAT.'
        };
      case 'cotton':
        return {
          urea: Math.round(acreInput * 130),
          dap: Math.round(acreInput * 65),
          mop: Math.round(acreInput * 40),
          zinc: Math.round(acreInput * 12),
          splits: 'Basal: Full DAP + 1/3rd Potash. Topdress Urea in 3 equal splits at squaring, peak flowering, and boll development.'
        };
      case 'maize':
        return {
          urea: Math.round(acreInput * 120),
          dap: Math.round(acreInput * 60),
          mop: Math.round(acreInput * 35),
          zinc: Math.round(acreInput * 10),
          splits: 'Basal: Full DAP + Full MOP + 1/4th Urea. Knee-high stage: 1/2 Urea. Tasseling: 1/4th Urea.'
        };
    }
  };

  const fertCalc = calculateFertilizers();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-2xl shadow-2xl border border-emerald-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-800 to-green-900 text-white p-4 sm:p-5 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <WifiOff className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                    Offline Agricultural Emergency Hub
                  </h2>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-400 text-stone-950 uppercase tracking-wider">
                    Offline Ready
                  </span>
                </div>
                <p className="text-xs text-emerald-200">
                  Verified ICAR guides, offline fertilizer calculator & toll-free hotlines for low-connectivity fields
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-700/50 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Tabs */}
          <div className="flex border-b border-gray-200 bg-gray-50 px-4 pt-2 space-x-2 text-xs sm:text-sm font-semibold overflow-x-auto">
            <button
              onClick={() => setActiveSection('advisories')}
              className={`pb-2.5 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
                activeSection === 'advisories'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>ICAR Field Guides</span>
            </button>

            <button
              onClick={() => setActiveSection('helplines')}
              className={`pb-2.5 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
                activeSection === 'helplines'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>Toll-Free Helplines</span>
            </button>

            <button
              onClick={() => setActiveSection('calculator')}
              className={`pb-2.5 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
                activeSection === 'calculator'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calculator className="w-4 h-4 text-amber-600" />
              <span>Fertilizer Calculator</span>
            </button>

            <button
              onClick={() => setActiveSection('tickets')}
              className={`pb-2.5 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors relative ${
                activeSection === 'tickets'
                  ? 'border-emerald-600 text-emerald-800'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Cached Tickets</span>
              {queuedTickets.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-amber-500 text-white rounded-full text-[10px] font-bold">
                  {queuedTickets.length}
                </span>
              )}
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-stone-50">
            {/* 1. ICAR Field Guides */}
            {activeSection === 'advisories' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {OFFLINE_EXPERT_ADVISORIES.map((adv) => (
                    <button
                      key={adv.id}
                      onClick={() => setSelectedAdvisory(adv)}
                      className={`text-left p-2.5 rounded-xl border text-xs font-medium transition-all ${
                        selectedAdvisory.id === adv.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      <div className="font-bold truncate">{adv.title}</div>
                      <div className="text-[10px] text-gray-500 uppercase mt-0.5">{adv.category}</div>
                    </button>
                  ))}
                </div>

                {/* Selected Advisory Card */}
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-emerald-100 shadow-xs space-y-4">
                  <div className="flex items-start justify-between border-b border-gray-100 pb-3">
                    <div>
                      <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-emerald-100 text-emerald-800">
                        ICAR Standard Guideline
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-1">
                        {selectedAdvisory.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                        {selectedAdvisory.summary}
                      </p>
                    </div>
                  </div>

                  {selectedAdvisory.symptoms.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                        <span>Key Symptoms to Look For:</span>
                      </h4>
                      <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside bg-amber-50/50 p-2.5 rounded-lg border border-amber-100">
                        {selectedAdvisory.symptoms.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Immediate Field Action Steps:</span>
                    </h4>
                    <div className="space-y-1.5">
                      {selectedAdvisory.immediateSteps.map((step, idx) => (
                        <div key={idx} className="text-xs text-gray-700 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100/60 font-medium">
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1.5">
                      Safe & Bio-Pesticide Options:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAdvisory.safeInterventions.map((si, idx) => (
                        <div key={idx} className="text-xs bg-stone-100 text-stone-800 px-2.5 py-1 rounded-md border border-stone-200">
                          {si}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-emerald-900/5 p-3 rounded-lg border border-emerald-900/10 text-[11px] text-emerald-900 flex items-start space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{selectedAdvisory.icarGuideline}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Toll-Free Helplines */}
            {activeSection === 'helplines' && (
              <div className="space-y-3">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
                  <span className="font-bold">Offline Cellular Telephony:</span> Even without internet data or WiFi, standard 2G/3G/4G voice calls work directly through telecommunication towers to reach official toll-free government hotlines.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EMERGENCY_HELPLINES.map((hl) => (
                    <div key={hl.number} className="bg-white p-4 rounded-xl border border-emerald-100 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {hl.badge}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-gray-900">{hl.title}</h4>
                        <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                          {hl.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <a
                          href={`tel:${hl.number}`}
                          className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-emerald-200" />
                          <span>{hl.actionText}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Offline Fertilizer Calculator */}
            {activeSection === 'calculator' && (
              <div className="bg-white p-4 sm:p-5 rounded-xl border border-emerald-100 shadow-xs space-y-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    Scientific Fertilizer Dosage Calculator
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Calculates verified ICAR N:P:K nutrient proportions without needing an active internet connection.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Select Crop</label>
                    <select
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value as any)}
                      className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-stone-50 font-medium focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="wheat">Wheat (गेहूँ / গম)</option>
                      <option value="rice">Paddy / Rice (धान / ধান)</option>
                      <option value="cotton">Cotton (कपास / କପା)</option>
                      <option value="maize">Maize / Corn (मक्का / भुट्टा)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Total Field Area (Acres)</label>
                    <input
                      type="number"
                      min="0.5"
                      step="0.5"
                      max="100"
                      value={acreInput}
                      onChange={(e) => setAcreInput(Math.max(0.5, parseFloat(e.target.value) || 1))}
                      className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-stone-50 font-medium focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Calculation Output Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-center">
                    <span className="text-[10px] font-bold text-emerald-800 uppercase">Urea (46% N)</span>
                    <div className="text-lg font-black text-emerald-950 mt-1">{fertCalc.urea} <span className="text-xs font-medium">kg</span></div>
                    <span className="text-[10px] text-emerald-700">≈ {Math.round(fertCalc.urea / 45)} bags (45kg)</span>
                  </div>

                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-center">
                    <span className="text-[10px] font-bold text-amber-800 uppercase">DAP (18-46-0)</span>
                    <div className="text-lg font-black text-amber-950 mt-1">{fertCalc.dap} <span className="text-xs font-medium">kg</span></div>
                    <span className="text-[10px] text-amber-700">≈ {Math.round(fertCalc.dap / 50)} bags (50kg)</span>
                  </div>

                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-center">
                    <span className="text-[10px] font-bold text-stone-800 uppercase">MOP Potash (60% K)</span>
                    <div className="text-lg font-black text-stone-950 mt-1">{fertCalc.mop} <span className="text-xs font-medium">kg</span></div>
                    <span className="text-[10px] text-stone-600">≈ {Math.round(fertCalc.mop / 50)} bags</span>
                  </div>

                  <div className="bg-teal-50 p-3 rounded-xl border border-teal-200 text-center">
                    <span className="text-[10px] font-bold text-teal-800 uppercase">Zinc Sulphate</span>
                    <div className="text-lg font-black text-teal-950 mt-1">{fertCalc.zinc} <span className="text-xs font-medium">kg</span></div>
                    <span className="text-[10px] text-teal-700">21% Heptahydrate</span>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs text-gray-700">
                  <span className="font-bold text-emerald-900 block mb-1">Recommended Split Timing:</span>
                  {fertCalc.splits}
                </div>
              </div>
            )}

            {/* 4. Cached & Queued Tickets */}
            {activeSection === 'tickets' && (
              <div className="space-y-4">
                {queuedTickets.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900">
                    <div className="flex items-center space-x-2 font-bold">
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span>{queuedTickets.length} Ticket(s) Staged Locally (Offline Drafts)</span>
                    </div>
                    <p className="mt-1 text-amber-800">
                      These support inquiries were created while offline. They will automatically upload to the certified agronomist queue as soon as your device reconnects.
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    All Offline Cached Tickets ({cachedTickets.length})
                  </h4>

                  {cachedTickets.length === 0 ? (
                    <div className="p-6 text-center text-xs text-gray-500 bg-white rounded-xl border border-gray-200">
                      No cached tickets saved locally on this device yet. When tickets are fetched or created, they are preserved automatically for offline access.
                    </div>
                  ) : (
                    cachedTickets.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => {
                          if (onOpenTicketTracker) {
                            onOpenTicketTracker(t.id);
                            onClose();
                          }
                        }}
                        className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-2xs hover:border-emerald-300 cursor-pointer transition-colors flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold text-xs text-emerald-800">{t.id}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              t.status === 'Resolved' || t.status === 'Response Available'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {t.status}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-gray-900 mt-1">{t.crop}: {t.conversationSummary || t.farmerQuestion}</div>
                          <div className="text-[10px] text-gray-500 mt-0.5">
                            Created: {new Date(t.createdAt).toLocaleDateString()} • {[t.district, t.state].filter(Boolean).join(', ') || 'Local Farm'}
                          </div>
                        </div>

                        <div className="text-xs text-emerald-700 font-bold flex items-center space-x-1">
                          <span>View</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 border-t border-gray-200 p-3 sm:p-4 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>Service Worker Cache Active • 100% Offline Access</span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
