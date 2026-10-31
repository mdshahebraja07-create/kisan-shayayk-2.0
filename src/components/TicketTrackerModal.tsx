import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, CheckCircle2, Clock, UserCheck, AlertCircle, ShieldCheck, ArrowRight, FileText, ExternalLink, Sparkles, WifiOff, Database } from 'lucide-react';
import { SupportTicket, TicketStatus } from '../types/ticket';
import { LanguageConfig } from '../types/languages';
import { APP_IMAGES } from '../config/assets';
import { getTickets, getTicketById, TICKET_EVENTS } from '../db/ticketRepository';
import { AnimatedArrow } from './common/AnimatedArrow';

interface TicketTrackerModalProps {
  currentLanguage: LanguageConfig;
  selectedTicketId?: string | null;
  onSelectTicket?: (id: string) => void;
  onOpenExpertPortal?: () => void;
}

const STATUS_STEPS: TicketStatus[] = [
  'Submitted',
  'Awaiting Expert Review',
  'Assigned',
  'Response Available',
  'Resolved',
];

export const TicketTrackerModal: React.FC<TicketTrackerModalProps> = ({
  currentLanguage,
  selectedTicketId,
  onSelectTicket,
  onOpenExpertPortal,
}) => {
  const [ticketIdInput, setTicketIdInput] = useState(selectedTicketId || '');
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [currentTicket, setCurrentTicket] = useState<SupportTicket | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isOfflineLoaded, setIsOfflineLoaded] = useState(false);

  const fetchTickets = async () => {
    try {
      const data = await getTickets();
      if (Array.isArray(data) && data.length > 0) {
        setTickets(data);
        setIsOfflineLoaded(typeof navigator !== 'undefined' && !navigator.onLine);
        if (selectedTicketId) {
          const matched = data.find((t: SupportTicket) => t.id === selectedTicketId);
          if (matched) setCurrentTicket(matched);
        } else if (!currentTicket) {
          setCurrentTicket(data[0]);
          setTicketIdInput(data[0].id);
        }
      }
    } catch (err) {
      console.warn('Failed to load tickets from repository:', err);
    }
  };

  useEffect(() => {
    fetchTickets();

    const handleUpdate = () => {
      fetchTickets();
    };

    window.addEventListener(TICKET_EVENTS.UPDATED, handleUpdate);
    return () => {
      window.removeEventListener(TICKET_EVENTS.UPDATED, handleUpdate);
    };
  }, [selectedTicketId]);

  const handleLookup = async (idToLookUp?: string) => {
    const targetId = (idToLookUp || ticketIdInput).trim();
    if (!targetId) return;

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const ticket = await getTicketById(targetId);
      if (ticket) {
        setCurrentTicket(ticket);
        setIsOfflineLoaded(typeof navigator !== 'undefined' && !navigator.onLine);
        if (onSelectTicket) onSelectTicket(ticket.id);
      } else {
        setErrorMsg(`No support ticket found with ID "${targetId}". Please verify the ID or check local database.`);
        setCurrentTicket(null);
      }
    } catch (err) {
      console.warn('Lookup error:', err);
      setErrorMsg(`Lookup failed for ticket "${targetId}".`);
    } finally {
      setIsLoading(false);
    }
  };

  const getStepIndex = (status: TicketStatus) => {
    const idx = STATUS_STEPS.indexOf(status);
    return idx >= 0 ? idx : 0;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Title & Banner with Photorealistic Ken Burns Animation */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-800/40">
        {/* Photorealistic Ken Burns Animated Backdrop */}
        <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
          <img
            src={APP_IMAGES.farmerHero}
            alt="Farmer in Field"
            className="w-full h-full object-cover animate-kenburns scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/85 to-transparent" />
        </div>

        {/* Ambient floating motes */}
        <div className="absolute top-4 left-1/3 w-2 h-2 rounded-full bg-emerald-400/50 blur-2xs animate-pollen-1 pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold backdrop-blur-xs mb-3 border border-emerald-400/20">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>Kisan Sahayak Support & Complaint Desk</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Track Agricultural Case & Expert Advisory
          </h1>
          <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed">
            Check the real-time status of your agricultural query, certified ICAR/KVK scientist diagnoses, and recommended crop remediation steps.
          </p>
        </div>

        {/* Search Bar inside Hero */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-2 max-w-lg">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Enter Ticket ID (e.g. KS-2026-8492)..."
              value={ticketIdInput}
              onChange={(e) => setTicketIdInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && handleLookup()}
              className="w-full pl-10 pr-4 py-3 bg-white text-gray-900 rounded-2xl text-sm font-mono font-bold focus:outline-hidden focus:ring-2 focus:ring-emerald-400 shadow-lg"
            />
          </div>
          <button
            onClick={() => handleLookup()}
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-gray-900 font-extrabold rounded-2xl text-sm shadow-md transition-all shrink-0 cursor-pointer"
          >
            {isLoading ? 'Searching...' : 'Track Case'}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs font-medium flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Grid: Left Recent Tickets, Right Active Ticket Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Cases Sidebar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-gray-900 text-sm">Recent Support Cases</h3>
              {isOfflineLoaded && (
                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold flex items-center space-x-1 border border-amber-200">
                  <WifiOff className="w-2.5 h-2.5" />
                  <span>Offline Cache</span>
                </span>
              )}
            </div>
            <span className="text-xs text-gray-500">{tickets.length} Available</span>
          </div>

          <div className="space-y-2.5">
            {tickets.map((t) => {
              const isActive = currentTicket?.id === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => {
                    setCurrentTicket(t);
                    setTicketIdInput(t.id);
                  }}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    isActive
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs'
                      : 'bg-white border-gray-200 hover:border-emerald-300 hover:bg-gray-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs text-emerald-900">
                      {t.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        t.status === 'Response Available'
                          ? 'bg-green-100 text-green-800'
                          : t.status === 'Awaiting Expert Review'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>

                  <p className="font-bold text-sm text-gray-900 mt-1 truncate">
                    {t.crop} • {t.category}
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-0.5">
                    {t.farmerName} • {t.state}
                  </p>
                </div>
              );
            })}
          </div>

          {onOpenExpertPortal && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs space-y-2">
              <p className="font-bold text-amber-950">Are you an Agricultural Scientist?</p>
              <p className="text-amber-800">
                Log in to review assigned cases, formulate certified packages of practices, and resolve farmer inquiries.
              </p>
              <button
                onClick={onOpenExpertPortal}
                className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold transition-colors shadow-2xs"
              >
                Go to Expert Portal
              </button>
            </div>
          )}
        </div>

        {/* Current Selected Ticket View */}
        <div className="lg:col-span-2 space-y-6">
          {currentTicket ? (
            <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
              {/* Ticket Top Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-2xl font-black text-gray-900">
                      {currentTicket.id}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                      Priority: {currentTicket.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Submitted on {new Date(currentTicket.createdAt).toLocaleString()} • Language: {currentTicket.language}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs font-semibold text-gray-500 block">Current Status</span>
                  <span className="text-sm font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mt-0.5">
                    {currentTicket.status}
                  </span>
                </div>
              </div>

              {/* Status Visual Stepper */}
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                  Case Lifecycle Progression
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                  {STATUS_STEPS.map((stepName, idx) => {
                    const currentIdx = getStepIndex(currentTicket.status);
                    const isDone = idx <= currentIdx;
                    return (
                      <div
                        key={stepName}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 ${
                          isDone
                            ? 'bg-emerald-50/80 border-emerald-500 text-emerald-900'
                            : 'bg-gray-50 border-gray-200 text-gray-400'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isDone ? 'bg-emerald-600 text-white' : 'bg-gray-300 text-gray-600'
                          }`}
                        >
                          {idx + 1}
                        </div>
                        <span className="font-semibold text-[11px] leading-tight">{stepName}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Farmer Problem & AI Preliminary Observation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                  <h4 className="font-bold text-gray-900">Farmer Query & Context</h4>
                  <p className="text-gray-700 italic">"{currentTicket.farmerQuestion}"</p>
                  <div className="pt-2 text-gray-600 space-y-1">
                    <p><span className="font-semibold">Crop:</span> {currentTicket.crop}</p>
                    <p><span className="font-semibold">Region:</span> {currentTicket.district ? `${currentTicket.district}, ` : ''}{currentTicket.state}</p>
                    <p><span className="font-semibold">Farmer:</span> {currentTicket.farmerName}</p>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-2">
                  <h4 className="font-bold text-emerald-950 flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>AI Triage & Uncertainty Score</span>
                  </h4>
                  <p className="text-emerald-900 leading-relaxed">
                    {currentTicket.aiPreliminaryObservations}
                  </p>
                  <p className="text-[11px] text-emerald-700 font-semibold">
                    Uncertainty: {currentTicket.uncertaintyScore}% • Escalation: {currentTicket.escalationReason}
                  </p>
                </div>
              </div>

              {/* Consented Crop Photo */}
              {currentTicket.imageUrl && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-700">Consented Field Photograph</h4>
                  <div className="rounded-2xl overflow-hidden border border-gray-200 max-h-56 bg-black flex items-center justify-center">
                    <img
                      src={currentTicket.imageUrl}
                      alt="Crop Field Photo"
                      className="max-h-56 w-auto object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Official Expert Response Section */}
              {currentTicket.expertResponse ? (
                <div className="p-5 sm:p-6 bg-emerald-50 border-2 border-emerald-500 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-base text-gray-900">
                          Verified Expert Recommendation
                        </h4>
                        <p className="text-xs text-emerald-800 font-semibold">
                          {currentTicket.expertResponse.expertName} • {currentTicket.expertResponse.institution}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-500">
                      Responded {new Date(currentTicket.expertResponse.respondedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Confirmed Official Diagnosis */}
                  <div className="bg-white p-3.5 rounded-2xl border border-emerald-200 text-xs">
                    <span className="font-bold text-emerald-950 block">Official Diagnosis:</span>
                    <p className="text-emerald-900 font-semibold mt-0.5">
                      {currentTicket.expertResponse.officialDiagnosis}
                    </p>
                  </div>

                  {/* Recommended Practical Steps */}
                  <div className="space-y-1.5 text-xs text-gray-800">
                    <span className="font-bold text-gray-900 block">Immediate Certified Action:</span>
                    <ol className="list-decimal pl-4 space-y-1">
                      {currentTicket.expertResponse.recommendedActions.map((action, i) => (
                        <li key={i}>{action}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Preventive Measures */}
                  {currentTicket.expertResponse.preventiveMeasures.length > 0 && (
                    <div className="space-y-1 text-xs text-gray-700">
                      <span className="font-bold text-gray-900 block">Preventive Measures for Next Season:</span>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {currentTicket.expertResponse.preventiveMeasures.map((pm, i) => (
                          <li key={i}>{pm}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Translation note as required by prompt */}
                  {currentTicket.expertResponse.translatedResponse && (
                    <div className="p-3 bg-white/80 rounded-xl border border-emerald-200 text-xs text-gray-800">
                      <span className="font-bold text-emerald-900 block">
                        Farmer Language Advisory (अनुवादित सलाह):
                      </span>
                      <p className="mt-1 font-medium">{currentTicket.expertResponse.translatedResponse}</p>
                      <p className="text-[10px] text-gray-500 mt-1 italic">
                        * Original English scientific advisory preserved above for accuracy.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 bg-amber-50/70 border border-amber-200 rounded-2xl text-center space-y-2">
                  <Clock className="w-8 h-8 text-amber-600 mx-auto" />
                  <h4 className="font-bold text-sm text-amber-950">
                    Awaiting Review by Certified KVK Agronomist
                  </h4>
                  <p className="text-xs text-amber-900 max-w-md mx-auto leading-relaxed">
                    This ticket has been securely queued at the state agricultural university station. Our agronomists examine leaf patterns and weather advisories to ensure safe chemical recommendations.
                  </p>
                </div>
              )}

              {/* Audit Log Timeline */}
              <div className="pt-4 border-t border-gray-100">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Verified Audit Trail
                </h4>
                <div className="space-y-2 text-xs">
                  {currentTicket.auditTrail.map((log) => (
                    <div key={log.id} className="flex items-start space-x-2 text-gray-600">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <div>
                        <span className="font-bold text-gray-800">{log.action}</span>
                        <span className="text-gray-400"> • {new Date(log.timestamp).toLocaleTimeString()} by </span>
                        <span className="font-semibold text-emerald-800">{log.actor} ({log.role})</span>
                        <p className="text-gray-500 text-[11px] mt-0.5">{log.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center text-gray-500">
              <FileText className="w-12 h-12 mx-auto text-gray-400 mb-2" />
              <p className="text-sm font-semibold">Select a case or enter a Ticket ID above.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
