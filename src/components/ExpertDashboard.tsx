import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UserCheck,
  ShieldCheck,
  CheckCircle,
  Search,
  Filter,
  AlertTriangle,
  ArrowRight,
  Save,
  Clock,
  Eye,
  Lock,
  Sparkles,
  Database,
  Building2,
  FileText,
  Send,
  MessageSquare,
  LogOut,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import { SupportTicket, TicketStatus, TicketPriority } from '../types/ticket';
import { APP_IMAGES } from '../config/assets';
import { getTickets, updateTicket, TICKET_EVENTS } from '../db/ticketRepository';
import { getCurrentUser, logoutToFarmerMode, addFarmerNotification } from '../db/authRepository';
import { ExpertProfile } from '../types/auth';

interface ExpertDashboardProps {
  onReturnToFarmer: () => void;
  onOpenAdminConsole?: () => void;
}

export const ExpertDashboard: React.FC<ExpertDashboardProps> = ({
  onReturnToFarmer,
  onOpenAdminConsole,
}) => {
  const currentUser = getCurrentUser();
  const expertProfile: ExpertProfile | null =
    currentUser.role === 'expert' ? currentUser.profile : null;

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Form states for expert diagnosis and response
  const [diagnosis, setDiagnosis] = useState('');
  const [action1, setAction1] = useState('');
  const [action2, setAction2] = useState('');
  const [preventive1, setPreventive1] = useState('');
  const [farmerTranslation, setFarmerTranslation] = useState('');
  const [internalNotes, setInternalNotes] = useState('');
  const [newStatus, setNewStatus] = useState<TicketStatus>('Response Sent');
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

    const handleUpdate = () => fetchTickets();
    window.addEventListener(TICKET_EVENTS.UPDATED, handleUpdate);
    return () => window.removeEventListener(TICKET_EVENTS.UPDATED, handleUpdate);
  }, []);

  const handleSelectTicket = (t: SupportTicket) => {
    setSelectedTicket(t);
    setDiagnosis(t.expertResponse?.officialDiagnosis || '');
    setAction1(t.expertResponse?.recommendedActions?.[0] || '');
    setAction2(t.expertResponse?.recommendedActions?.[1] || '');
    setPreventive1(t.expertResponse?.preventiveMeasures?.[0] || '');
    setFarmerTranslation(t.expertResponse?.translatedResponse || '');
    setInternalNotes(t.expertInternalNotes || '');
    setNewStatus(t.status || 'Response Sent');
    setNotification(null);
  };

  // Submit Official Expert Prescription & update status
  const handleSaveResponse = async () => {
    if (!selectedTicket) return;
    if (!diagnosis.trim() || !action1.trim()) {
      setNotification({
        text: 'Please provide at least the Official Diagnosis and one Recommended Action.',
        isError: true,
      });
      return;
    }

    setIsSaving(true);
    setNotification(null);

    const expertName = expertProfile?.name || 'Dr. Gurpreet Singh';
    const institution = expertProfile?.institution || 'Punjab Agricultural University (PAU)';

    const updatedData: Partial<SupportTicket> = {
      status: newStatus,
      assignedExpert: {
        id: expertProfile?.id || 'EXP-PAU-01',
        name: expertName,
        title: expertProfile?.title || 'Principal Plant Pathologist',
        institution: institution,
      },
      expertResponse: {
        respondedAt: new Date().toISOString(),
        expertName,
        institution,
        officialDiagnosis: diagnosis,
        recommendedActions: [action1, action2].filter(Boolean),
        preventiveMeasures: [preventive1].filter(Boolean),
        translatedResponse: farmerTranslation || undefined,
      },
      expertInternalNotes: internalNotes || undefined,
    };

    try {
      const result = await updateTicket(selectedTicket.id, updatedData);
      if (result) {
        setSelectedTicket(result);

        // Notify farmer through the notification store
        addFarmerNotification({
          complaintId: selectedTicket.id,
          title: `Expert Response: ${result.crop}`,
          message: `${expertName} (${institution}) has reviewed your case and provided a prescription: "${diagnosis}".`,
          expertName,
          statusUpdate: newStatus,
        });

        setNotification({
          text: `Prescription issued for Complaint ${selectedTicket.id}. Farmer notified.`,
        });
      }
    } catch (err: any) {
      setNotification({ text: `Failed to save: ${err?.message}`, isError: true });
    } finally {
      setIsSaving(false);
    }
  };

  // 6 EXACT DATABASE-DERIVED STATISTICAL METRICS (as requested in prompt)
  const totalRequests = tickets.length;
  const newRequests = tickets.filter((t) => t.status === 'NEW' || t.status === 'Submitted').length;
  const pendingRequests = tickets.filter((t) => t.status === 'ASSIGNED' || t.status === 'Assigned' || t.status === 'Awaiting Expert Review').length;
  const underReviewRequests = tickets.filter((t) => t.status === 'UNDER REVIEW' || t.status === 'Under Review').length;
  const resolvedRequests = tickets.filter((t) => t.status === 'RESOLVED' || t.status === 'Resolved').length;
  const urgentRequests = tickets.filter((t) => t.priority === 'Critical' || t.priority === 'High').length;

  // Filtered tickets list
  const filteredTickets = tickets.filter((t) => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        t.id.toLowerCase().includes(q) ||
        t.crop.toLowerCase().includes(q) ||
        t.farmerQuestion.toLowerCase().includes(q) ||
        (t.farmerName && t.farmerName.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="py-4 space-y-6 max-w-7xl mx-auto">
      {/* 1. Expert Profile Header Bar */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-black text-stone-900">
                {expertProfile?.name || 'Dr. Gurpreet Singh'}
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                Verified Expert
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium">
              {expertProfile?.title || 'Principal Plant Pathologist'} · {expertProfile?.institution || 'PAU Ludhiana'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {onOpenAdminConsole && (
            <button
              onClick={onOpenAdminConsole}
              className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Admin Directorate
            </button>
          )}

          <button
            onClick={() => {
              logoutToFarmerMode();
              onReturnToFarmer();
            }}
            className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit to Farmer View</span>
          </button>
        </div>
      </div>

      {/* 2. THE 6 EXACT STATISTICAL CARDS DERIVED FROM DATABASE */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Metric 1 */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-stone-500 block uppercase">1. Total Requests</span>
          <div className="text-2xl font-black text-stone-900">{totalRequests}</div>
          <span className="text-[10px] text-stone-400">All database cases</span>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-blue-800 block uppercase">2. New Requests</span>
          <div className="text-2xl font-black text-blue-900">{newRequests}</div>
          <span className="text-[10px] text-blue-600">Fresh farmer queries</span>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-amber-800 block uppercase">3. Pending</span>
          <div className="text-2xl font-black text-amber-900">{pendingRequests}</div>
          <span className="text-[10px] text-amber-600">Assigned / Queue</span>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-purple-800 block uppercase">4. Under Review</span>
          <div className="text-2xl font-black text-purple-900">{underReviewRequests}</div>
          <span className="text-[10px] text-purple-600">Active diagnosis</span>
        </div>

        {/* Metric 5 */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-emerald-800 block uppercase">5. Resolved</span>
          <div className="text-2xl font-black text-emerald-900">{resolvedRequests}</div>
          <span className="text-[10px] text-emerald-600">Prescription completed</span>
        </div>

        {/* Metric 6 */}
        <div className="bg-white p-4 rounded-2xl border border-red-200 bg-red-50/40 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-red-800 block uppercase">6. Urgent Attention</span>
          <div className="text-2xl font-black text-red-900">{urgentRequests}</div>
          <span className="text-[10px] text-red-600">Critical / High hazard</span>
        </div>
      </div>

      {/* 3. Main Workspace: Complaint List & Detail Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Complaint Inbox & Filters */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-stone-900">Farmer Complaints Inbox</h3>
            <span className="text-xs font-semibold text-stone-500">{filteredTickets.length} items</span>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
            <input
              type="text"
              placeholder="Search by ID, crop, or symptom..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {/* Filter Pills */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
            >
              <option value="all">All Statuses</option>
              <option value="Submitted">NEW / Submitted</option>
              <option value="Assigned">Assigned</option>
              <option value="Under Review">Under Review</option>
              <option value="Response Sent">Response Sent</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
            >
              <option value="all">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Ticket Items List */}
          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
            {filteredTickets.map((t) => {
              const isSelected = selectedTicket?.id === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => handleSelectTicket(t)}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all space-y-1.5 ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-xs'
                      : 'border-stone-200 bg-white hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-stone-900">{t.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.priority === 'Critical'
                          ? 'bg-red-100 text-red-800'
                          : t.priority === 'High'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      {t.priority}
                    </span>
                  </div>

                  <div className="font-bold text-xs text-stone-800 flex items-center justify-between">
                    <span>{t.crop} · {t.category}</span>
                    <span className="text-[10px] text-stone-500 font-normal">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-[11px] text-stone-600 line-clamp-2 leading-relaxed">
                    {t.farmerQuestion}
                  </p>

                  <div className="pt-1 flex items-center justify-between text-[10px]">
                    <span className="text-emerald-800 font-bold">{t.status}</span>
                    <span className="text-stone-400">{t.state || 'Pan-India'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Farmer Complaint Detail & Expert Prescription Workspace */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-xs space-y-6">
          {selectedTicket ? (
            <div className="space-y-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-sm font-black text-stone-900">
                      {selectedTicket.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      {selectedTicket.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-stone-900 mt-1">
                    {selectedTicket.crop} — {selectedTicket.category}
                  </h3>
                  <p className="text-xs text-stone-500">
                    Farmer: {selectedTicket.farmerName || 'Anonymous Farmer'} · Language: {selectedTicket.language} · Region: {selectedTicket.district || selectedTicket.state}
                  </p>
                </div>

                {/* Status Changer Buttons (NEW -> ASSIGNED -> UNDER REVIEW -> RESPONSE SENT -> RESOLVED) */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-stone-500 uppercase block">
                    Change Complaint Status:
                  </span>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as TicketStatus)}
                    className="px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-stone-900"
                  >
                    <option value="Submitted">NEW / Submitted</option>
                    <option value="Assigned">ASSIGNED</option>
                    <option value="Under Review">UNDER REVIEW</option>
                    <option value="Response Sent">RESPONSE SENT</option>
                    <option value="Resolved">RESOLVED</option>
                  </select>
                </div>
              </div>

              {/* Status Alert Notification */}
              {notification && (
                <div
                  className={`p-3 rounded-xl text-xs flex items-center justify-between ${
                    notification.isError
                      ? 'bg-red-50 border border-red-200 text-red-800'
                      : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                  }`}
                >
                  <span>{notification.text}</span>
                  <button onClick={() => setNotification(null)} className="font-bold ml-2">✕</button>
                </div>
              )}

              {/* Farmer Query & Crop Image (with Consent check) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2 text-xs">
                  <span className="font-bold text-stone-800 block">Farmer Query & Description</span>
                  <p className="text-stone-700 leading-relaxed font-medium">
                    &ldquo;{selectedTicket.farmerQuestion}&rdquo;
                  </p>
                  {selectedTicket.conversationSummary && (
                    <p className="text-[11px] text-stone-500 italic pt-1 border-t border-stone-200">
                      Summary: {selectedTicket.conversationSummary}
                    </p>
                  )}
                  <div className="text-[10px] text-stone-400">
                    Consent to share with experts: {selectedTicket.farmerConsentGranted ? 'Granted' : 'Restricted'}
                  </div>
                </div>

                {/* Uploaded Photograph (Consent-governed) */}
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2 text-xs">
                  <span className="font-bold text-stone-800 block">Uploaded Foliar Image</span>
                  {selectedTicket.imageUrl && selectedTicket.farmerConsentGranted ? (
                    <div className="relative rounded-xl overflow-hidden h-36 border border-stone-200">
                      <img
                        src={selectedTicket.imageUrl}
                        alt="Crop foliar lesion"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : selectedTicket.imageUrl ? (
                    <div className="p-4 text-center text-stone-400 text-xs italic">
                      Farmer opted not to share photo publicly.
                    </div>
                  ) : (
                    <div className="p-4 text-center text-stone-400 text-xs italic">
                      No photograph attached to this ticket.
                    </div>
                  )}
                </div>
              </div>

              {/* AI-Generated Preliminary Observations */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-emerald-950">
                  <span className="flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                    <span>AI Preliminary Observations</span>
                  </span>
                  <span className="text-[11px] text-emerald-800">
                    Uncertainty: {selectedTicket.uncertaintyScore}%
                  </span>
                </div>
                <p className="text-emerald-900 leading-relaxed">
                  {selectedTicket.aiPreliminaryObservations}
                </p>
              </div>

              {/* Expert Prescription Formulation Form */}
              <div className="space-y-4 pt-2 border-t border-stone-100">
                <h4 className="font-bold text-sm text-stone-900 flex items-center space-x-1.5">
                  <FileText className="w-4 h-4 text-amber-700" />
                  <span>Formulate Official Expert Prescription</span>
                </h4>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800">Official Diagnosis</label>
                  <input
                    type="text"
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    placeholder="e.g., Stripe Rust (Puccinia striiformis f. sp. tritici) - Initial Spore Release"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-800">Immediate Action 1 (Organic/Cultural)</label>
                    <input
                      type="text"
                      value={action1}
                      onChange={(e) => setAction1(e.target.value)}
                      placeholder="e.g., Drain standing furrow water; avoid top dressing urea."
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-800">Immediate Action 2 (Approved Dosage)</label>
                    <input
                      type="text"
                      value={action2}
                      onChange={(e) => setAction2(e.target.value)}
                      placeholder="e.g., Spray Propiconazole 25% EC @ 1ml/L during clear morning spray window."
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-800">Preventive Agronomic Measures</label>
                  <input
                    type="text"
                    value={preventive1}
                    onChange={(e) => setPreventive1(e.target.value)}
                    placeholder="e.g., Practice crop rotation; use resistant certified seeds next season."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
                  />
                </div>

                {/* Submit Response CTA */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={handleSaveResponse}
                    disabled={isSaving}
                    className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{isSaving ? 'Issuing Prescription...' : 'Issue Prescription & Notify Farmer'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setNewStatus('Resolved');
                      handleSaveResponse();
                    }}
                    className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Mark as Resolved</span>
                  </button>
                </div>
              </div>

              {/* Audit Trail */}
              {selectedTicket.auditTrail && selectedTicket.auditTrail.length > 0 && (
                <div className="pt-3 border-t border-stone-100 space-y-2">
                  <span className="text-[11px] font-bold text-stone-500 uppercase">
                    Audit Trail & Case History
                  </span>
                  <div className="space-y-1.5 max-h-32 overflow-y-auto">
                    {selectedTicket.auditTrail.map((log) => (
                      <div key={log.id} className="text-[11px] text-stone-600 bg-stone-50 p-2 rounded-lg">
                        <span className="font-bold text-stone-800">{log.actor} ({log.role}): </span>
                        <span>{log.action} — {log.details}</span>
                        <span className="text-stone-400 ml-1">({new Date(log.timestamp).toLocaleTimeString()})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16 text-stone-400 space-y-2">
              <FileText className="w-10 h-10 mx-auto" />
              <p>Select a complaint from the left to view details and issue prescriptions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
