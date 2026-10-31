import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCheck, ShieldAlert, CheckCircle, Search, Filter, AlertTriangle, ArrowRight, Save, Clock, Eye, Lock, Sparkles, Database } from 'lucide-react';
import { SupportTicket, TicketStatus, TicketPriority } from '../types/ticket';
import { APP_IMAGES } from '../config/assets';
import { getTickets, updateTicket, TICKET_EVENTS } from '../db/ticketRepository';
import { AnimatedArrow } from './common/AnimatedArrow';

interface ExpertDashboardProps {
  onReturnToFarmer: () => void;
}

const EXPERT_PROFILES = [
  {
    id: 'EXP-PAU-01',
    name: 'Dr. Gurpreet Singh',
    role: 'Principal Plant Pathologist',
    institution: 'Punjab Agricultural University (PAU), Ludhiana',
    specialties: ['Wheat Rust', 'Paddy Blast', 'Foliar Fungicides'],
  },
  {
    id: 'EXP-CICR-02',
    name: 'Dr. Ananya Sen',
    role: 'Senior Entomologist',
    institution: 'ICAR-Central Institute for Cotton Research (CICR), Nagpur',
    specialties: ['Bt Cotton IPM', 'Pink Bollworm', 'Biological Control'],
  },
  {
    id: 'EXP-KVK-03',
    name: 'Dr. Ramesh Sharma',
    role: 'Agronomy Extension Specialist',
    institution: 'Krishi Vigyan Kendra (KVK), Pune',
    specialties: ['Tomato Blight', 'Sugarcane Nutrition', 'Soil Health'],
  },
];

export const ExpertDashboard: React.FC<ExpertDashboardProps> = ({ onReturnToFarmer }) => {
  const [selectedExpert, setSelectedExpert] = useState(EXPERT_PROFILES[0]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Form states for expert response
  const [diagnosis, setDiagnosis] = useState('');
  const [action1, setAction1] = useState('');
  const [action2, setAction2] = useState('');
  const [preventive1, setPreventive1] = useState('');
  const [farmerTranslation, setFarmerTranslation] = useState('');
  const [internalNotes, setInternalNotes] = useState('');
  const [newStatus, setNewStatus] = useState<TicketStatus>('Response Available');
  const [notification, setNotification] = useState<{ text: string; isError?: boolean } | null>(null);

  const fetchTickets = async () => {
    try {
      const data = await getTickets();
      if (Array.isArray(data)) {
        setTickets(data);
        if (data.length > 0 && !selectedTicket) {
          handleSelectTicket(data[0]);
        }
      }
    } catch (err) {
      console.error('Fetch tickets error:', err);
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
  }, []);

  const handleSelectTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    if (ticket.expertResponse) {
      setDiagnosis(ticket.expertResponse.officialDiagnosis || '');
      setAction1(ticket.expertResponse.recommendedActions?.[0] || '');
      setAction2(ticket.expertResponse.recommendedActions?.[1] || '');
      setPreventive1(ticket.expertResponse.preventiveMeasures?.[0] || '');
      setFarmerTranslation(ticket.expertResponse.translatedResponse || '');
    } else {
      setDiagnosis(`Confirmed field symptoms of ${ticket.crop} stress under ${ticket.category}.`);
      setAction1('Inspect 20 random plants across the field diagonal to determine economic threshold level (ETL).');
      setAction2('Apply university recommended biological spray (e.g. Trichoderma / Neem Azadirachtin 1500 ppm).');
      setPreventive1('Ensure clean sanitation of field bunds and adopt certified resistant seed varieties.');
      setFarmerTranslation('');
    }
    setInternalNotes(ticket.expertInternalNotes || '');
    setNewStatus(ticket.status === 'Submitted' ? 'Awaiting Expert Review' : ticket.status);
  };

  const handleAssignToMe = async () => {
    if (!selectedTicket) return;
    setIsSaving(true);
    try {
      const updated = await updateTicket(
        selectedTicket.id,
        {
          status: 'Assigned',
          assignedExpert: {
            id: selectedExpert.id,
            name: selectedExpert.name,
            title: selectedExpert.role,
            institution: selectedExpert.institution,
          },
        },
        selectedExpert.name
      );

      setSelectedTicket(updated);
      setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setNotification({ text: `Case ${updated.id} assigned to ${selectedExpert.name}. Persisted to database.` });
      setTimeout(() => setNotification(null), 3500);
    } catch (err: any) {
      console.error(err);
      setNotification({ text: 'Error assigning ticket: ' + err?.message, isError: true });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveResponse = async () => {
    if (!selectedTicket) return;
    setIsSaving(true);

    const recommendedActions = [action1.trim(), action2.trim()].filter(Boolean);
    const preventiveMeasures = [preventive1.trim()].filter(Boolean);

    try {
      const updated = await updateTicket(
        selectedTicket.id,
        {
          status: newStatus,
          assignedExpert: {
            id: selectedExpert.id,
            name: selectedExpert.name,
            title: selectedExpert.role,
            institution: selectedExpert.institution,
          },
          expertResponse: {
            respondedAt: new Date().toISOString(),
            expertName: selectedExpert.name,
            institution: selectedExpert.institution,
            officialDiagnosis: diagnosis,
            recommendedActions,
            preventiveMeasures,
            translatedResponse: farmerTranslation || undefined,
            referenceDocs: [`${selectedExpert.institution} Field Advisory`],
          },
          expertInternalNotes: internalNotes,
        },
        selectedExpert.name
      );

      setSelectedTicket(updated);
      setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setNotification({
        text: `Official Diagnosis & Package of Practices published for Case ${updated.id} (${newStatus})! Persisted across IndexedDB & Netlify cloud.`,
      });
      setTimeout(() => setNotification(null), 4000);
    } catch (err: any) {
      console.error(err);
      setNotification({ text: 'Error saving response: ' + err?.message, isError: true });
    } finally {
      setIsSaving(false);
    }
  };

  const filteredTickets = tickets.filter((t) => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match =
        t.id.toLowerCase().includes(q) ||
        t.crop.toLowerCase().includes(q) ||
        t.farmerName?.toLowerCase().includes(q) ||
        t.state.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Top Banner with Realistic Photo Animation & Expert Authentication */}
      <div className="relative overflow-hidden bg-gradient-to-r from-gray-950 via-amber-950 to-gray-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-900/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Photorealistic Ken Burns Animated Backdrop */}
        <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
          <img
            src={APP_IMAGES.agriScientist}
            alt="Agricultural Scientist"
            className="w-full h-full object-cover animate-kenburns scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-amber-950/90 to-gray-950/80" />
        </div>

        {/* Ambient floating motes */}
        <div className="absolute top-4 right-1/4 w-2 h-2 rounded-full bg-amber-400/50 blur-2xs animate-pollen-1 pointer-events-none" />

        <div className="relative z-10 max-w-xl">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30 flex items-center space-x-1.5 backdrop-blur-xs">
              <Lock className="w-3.5 h-3.5" />
              <span>Restricted Agricultural Scientist Dashboard</span>
            </span>
            <span className="text-xs text-amber-200/80 font-mono">ICAR & KVK NETWORK</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 text-white">
            Agricultural Expert Portal
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
            Review escalated farmer cases, verify preliminary AI observations, and prescribe certified university packages of practices.
          </p>
        </div>

        {/* Authenticated Scientist Card */}
        <div className="relative z-10 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-xs space-y-2 w-full md:w-auto shadow-xl">
          <div className="flex items-center space-x-3">
            <img
              src={APP_IMAGES.agriScientist}
              alt="Scientist Avatar"
              className="w-12 h-12 rounded-xl object-cover border border-amber-400/40 shadow-xs"
            />
            <div>
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">
                Active Scientist
              </span>
              <p className="font-extrabold text-sm text-white">{selectedExpert.name}</p>
              <p className="text-[11px] text-gray-300 truncate max-w-[200px]">{selectedExpert.role}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <label className="text-[10px] text-gray-400 block mb-1">Switch Scientist Persona:</label>
            <select
              value={selectedExpert.id}
              onChange={(e) => {
                const exp = EXPERT_PROFILES.find((p) => p.id === e.target.value);
                if (exp) setSelectedExpert(exp);
              }}
              className="w-full px-2.5 py-1.5 bg-gray-900 text-white border border-gray-700 rounded-xl font-bold focus:ring-2 focus:ring-amber-500 text-xs"
            >
              {EXPERT_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Metrics Counter */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
          <span className="text-gray-500 font-medium">Total Cases</span>
          <p className="text-2xl font-extrabold text-gray-900 mt-1">{tickets.length}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
          <span className="text-amber-600 font-medium">Awaiting Review</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">
            {tickets.filter((t) => t.status === 'Awaiting Expert Review' || t.status === 'Submitted').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
          <span className="text-red-600 font-medium">Critical Priority</span>
          <p className="text-2xl font-extrabold text-red-600 mt-1">
            {tickets.filter((t) => t.priority === 'Critical').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
          <span className="text-emerald-700 font-medium">Response Ready / Resolved</span>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">
            {tickets.filter((t) => t.status === 'Response Available' || t.status === 'Resolved').length}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Ticket ID, crop, farmer name, or state..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
          />
        </div>

        <div className="flex items-center space-x-2 flex-wrap gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-xl font-medium text-xs"
          >
            <option value="all">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Awaiting Expert Review">Awaiting Expert Review</option>
            <option value="Assigned">Assigned</option>
            <option value="Response Available">Response Available</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-xl font-medium text-xs"
          >
            <option value="all">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>

          <button
            onClick={onReturnToFarmer}
            className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-semibold transition-colors"
          >
            Back to Farmer View
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cases List Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-bold text-gray-900 text-sm">
            Queue Cases ({filteredTickets.length})
          </h3>

          <div className="space-y-2.5 max-h-[750px] overflow-y-auto pr-1">
            {filteredTickets.map((t) => {
              const isSelected = selectedTicket?.id === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => handleSelectTicket(t)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-50/90 border-amber-500 ring-2 ring-amber-500/20 shadow-xs'
                      : 'bg-white border-gray-200 hover:border-amber-300 hover:bg-gray-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs text-amber-950">
                      {t.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        t.priority === 'Critical'
                          ? 'bg-red-100 text-red-800'
                          : t.priority === 'High'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {t.priority}
                    </span>
                  </div>

                  <p className="font-bold text-sm text-gray-900 mt-1 truncate">
                    {t.crop} • {t.category}
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-0.5">
                    {t.farmerName} • {t.state} ({t.language})
                  </p>

                  <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                    <span className="text-gray-500 font-medium">Status:</span>
                    <span className="font-bold text-emerald-800">{t.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Case Workspace (8 cols) */}
        <div className="lg:col-span-8">
          {selectedTicket ? (
            <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-2xl font-black text-gray-900">
                      {selectedTicket.id}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                      {selectedTicket.priority} Priority
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Language: <span className="font-semibold text-gray-800">{selectedTicket.language}</span> • Region: {selectedTicket.state} • Created: {new Date(selectedTicket.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleAssignToMe}
                    disabled={isSaving}
                    className="px-3.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-xl text-xs transition-colors flex items-center space-x-1"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Assign to Me</span>
                  </button>
                </div>
              </div>

              {/* Farmer Problem & AI Triage */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                  <span className="font-bold text-gray-900 uppercase tracking-wider block text-[11px]">
                    Farmer Submitted Inquiry
                  </span>
                  <p className="text-gray-800 italic font-medium leading-relaxed">
                    "{selectedTicket.farmerQuestion}"
                  </p>
                  <div className="pt-2 text-gray-600 space-y-0.5 border-t border-gray-200">
                    <p><span className="font-semibold">Crop:</span> {selectedTicket.crop}</p>
                    <p><span className="font-semibold">Category:</span> {selectedTicket.category}</p>
                    <p><span className="font-semibold">Consent:</span> {selectedTicket.farmerConsentGranted ? 'Granted' : 'No'}</p>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-2">
                  <span className="font-bold text-emerald-950 uppercase tracking-wider block text-[11px] flex items-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>AI Preliminary Assessment (Unconfirmed)</span>
                  </span>
                  <p className="text-emerald-900 leading-relaxed">
                    {selectedTicket.aiPreliminaryObservations}
                  </p>
                  <p className="text-[11px] text-emerald-800 font-semibold pt-1">
                    Uncertainty Score: {selectedTicket.uncertaintyScore}% • Escalation: {selectedTicket.escalationReason}
                  </p>
                </div>
              </div>

              {/* Uploaded Crop Image if present */}
              {selectedTicket.imageUrl && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-700">Consented Field Photograph</span>
                  <div className="rounded-2xl overflow-hidden border border-gray-200 max-h-60 bg-black flex items-center justify-center">
                    <img
                      src={selectedTicket.imageUrl}
                      alt="Crop Field Photo"
                      className="max-h-60 w-auto object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Official Response Composer */}
              <div className="p-5 bg-amber-50/50 border-2 border-amber-300 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900">
                      Formulate Official Agronomist Response
                    </h4>
                    <p className="text-xs text-amber-900">
                      Prescribe verified ICAR/KVK remedies & safe IPM dosages
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-gray-600">Update Status:</span>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as TicketStatus)}
                      className="px-2.5 py-1 bg-white border border-gray-300 rounded-xl text-xs font-bold"
                    >
                      <option value="Awaiting Expert Review">Awaiting Expert Review</option>
                      <option value="Assigned">Assigned</option>
                      <option value="Response Available">Response Available</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-gray-800 mb-1">
                      Official Confirmed Diagnosis
                    </label>
                    <input
                      type="text"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="e.g. Confirmed Yellow Rust (Puccinia striiformis) or Pink Bollworm"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-gray-800 mb-1">
                        Recommended Action 1 (Immediate spray / dosage)
                      </label>
                      <textarea
                        rows={2}
                        value={action1}
                        onChange={(e) => setAction1(e.target.value)}
                        placeholder="e.g. Spray Propiconazole 25% EC @ 1 ml/Litre in afternoon..."
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-gray-800 mb-1">
                        Recommended Action 2 (Field practice / caution)
                      </label>
                      <textarea
                        rows={2}
                        value={action2}
                        onChange={(e) => setAction2(e.target.value)}
                        placeholder="e.g. Avoid nitrogen overdose; ensure hollow cone nozzle..."
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">
                      Preventive Advice for Next Season
                    </label>
                    <input
                      type="text"
                      value={preventive1}
                      onChange={(e) => setPreventive1(e.target.value)}
                      placeholder="e.g. Use certified resistant varieties like DBW 187 or HD 3226"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-1">
                      Farmer-Facing Translated Advisory (In {selectedTicket.language})
                    </label>
                    <textarea
                      rows={2}
                      value={farmerTranslation}
                      onChange={(e) => setFarmerTranslation(e.target.value)}
                      placeholder={`Optional translated version for farmer in ${selectedTicket.language} script...`}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Internal KVK Scientific Notes (Not shown to farmer)
                    </label>
                    <input
                      type="text"
                      value={internalNotes}
                      onChange={(e) => setInternalNotes(e.target.value)}
                      placeholder="e.g. Alerted extension officer Mr. Patel for village cluster survey."
                      className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-xl text-xs text-gray-600"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleSaveResponse}
                    disabled={isSaving}
                    className="px-6 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>{isSaving ? 'Submitting...' : 'Issue Verified Advisory to Farmer'}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center text-gray-500">
              <Eye className="w-10 h-10 mx-auto text-gray-400 mb-2" />
              <p className="text-sm font-semibold">Select a case from the queue to review.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
