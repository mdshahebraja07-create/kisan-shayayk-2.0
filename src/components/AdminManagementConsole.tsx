import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  UserCheck,
  UserX,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Search,
  Filter,
  ArrowRight,
  RefreshCw,
  Users,
  Activity,
  FileText
} from 'lucide-react';
import { getAllExperts, setExpertApproval } from '../db/authRepository';
import { ExpertProfile } from '../types/auth';
import { SupportTicket, TicketStatus } from '../types/ticket';
import { getTickets, updateTicket } from '../db/ticketRepository';

interface AdminManagementConsoleProps {
  onReturnToDashboard: () => void;
}

export const AdminManagementConsole: React.FC<AdminManagementConsoleProps> = ({
  onReturnToDashboard,
}) => {
  const [experts, setExperts] = useState<ExpertProfile[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [selectedTab, setSelectedTab] = useState<'experts' | 'unresolved' | 'assign'>('experts');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  const refreshData = async () => {
    setExperts(getAllExperts());
    try {
      const data = await getTickets();
      if (Array.isArray(data)) setTickets(data);
    } catch {}
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleApproveExpert = (id: string) => {
    const success = setExpertApproval(id, 'approved');
    if (success) {
      setNotification('Expert account approved successfully. Credentials activated.');
      refreshData();
    }
  };

  const handleRejectExpert = (id: string) => {
    const success = setExpertApproval(id, 'rejected');
    if (success) {
      setNotification('Expert account access has been suspended.');
      refreshData();
    }
  };

  const handleAssignTicket = async (ticketId: string, expert: ExpertProfile) => {
    try {
      await updateTicket(ticketId, {
        status: 'Assigned',
        assignedExpert: {
          id: expert.id,
          name: expert.name,
          title: expert.title,
          institution: expert.institution,
        },
      });
      setNotification(`Complaint ${ticketId} assigned to ${expert.name}.`);
      refreshData();
    } catch (err: any) {
      setNotification(`Assignment error: ${err?.message}`);
    }
  };

  const unresolvedTickets = tickets.filter(
    (t) => t.status === 'Submitted' || t.status === 'Awaiting Expert Review' || t.status === 'Under Review'
  );

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Directorate Extension Administration</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            Expert Account Approval & Complaint Governance
          </h2>
        </div>

        <button
          onClick={onReturnToDashboard}
          className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer self-start sm:self-auto"
        >
          Return to Portal
        </button>
      </div>

      {notification && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-center justify-between">
          <span>{notification}</span>
          <button onClick={() => setNotification(null)} className="text-emerald-700 font-bold ml-2">
            ✕
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-stone-100 pb-2 text-xs font-bold text-stone-600">
        <button
          onClick={() => setSelectedTab('experts')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            selectedTab === 'experts' ? 'bg-emerald-800 text-white' : 'hover:bg-stone-100'
          }`}
        >
          Expert Accounts ({experts.length})
        </button>
        <button
          onClick={() => setSelectedTab('unresolved')}
          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            selectedTab === 'unresolved' ? 'bg-emerald-800 text-white' : 'hover:bg-stone-100'
          }`}
        >
          Unresolved Complaints ({unresolvedTickets.length})
        </button>
      </div>

      {/* TAB 1: EXPERTS APPROVAL & ACCESS */}
      {selectedTab === 'experts' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {experts.map((exp) => (
              <div
                key={exp.id}
                className="p-5 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-stone-900">{exp.name}</h4>
                      <p className="text-xs text-stone-500">{exp.title}</p>
                      <p className="text-xs text-emerald-800 font-medium">{exp.institution}</p>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        exp.approvalStatus === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : exp.approvalStatus === 'pending_approval'
                          ? 'bg-amber-100 text-amber-800 animate-pulse'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {exp.approvalStatus.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-2 text-xs text-stone-600 space-y-0.5">
                    <p>Email: {exp.email}</p>
                    <p>License ID: {exp.licenseId}</p>
                    <p>Specialization: {exp.specialization.join(', ')}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-stone-500">
                    {exp.activeComplaintsCount} Active · {exp.resolvedComplaintsCount} Resolved
                  </span>

                  <div className="flex items-center space-x-1.5">
                    {exp.approvalStatus !== 'approved' && (
                      <button
                        onClick={() => handleApproveExpert(exp.id)}
                        className="px-2.5 py-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg cursor-pointer"
                      >
                        Approve
                      </button>
                    )}
                    {exp.approvalStatus === 'approved' && (
                      <button
                        onClick={() => handleRejectExpert(exp.id)}
                        className="px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded-lg cursor-pointer"
                      >
                        Suspend
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: UNRESOLVED COMPLAINTS & DIRECT ASSIGNMENT */}
      {selectedTab === 'unresolved' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500 font-bold uppercase text-[10px]">
                  <th className="py-2.5 px-3">Complaint ID</th>
                  <th className="py-2.5 px-3">Crop & Issue</th>
                  <th className="py-2.5 px-3">Priority</th>
                  <th className="py-2.5 px-3">Current Status</th>
                  <th className="py-2.5 px-3">Assigned Expert</th>
                  <th className="py-2.5 px-3">Assign / Reassign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {unresolvedTickets.map((t) => (
                  <tr key={t.id} className="hover:bg-stone-50/70">
                    <td className="py-3 px-3 font-mono font-bold text-stone-900">{t.id}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-stone-900">{t.crop}</div>
                      <div className="text-stone-500 truncate max-w-xs">{t.farmerQuestion}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.priority === 'Critical'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-stone-700">{t.status}</td>
                    <td className="py-3 px-3 text-stone-600">
                      {t.assignedExpert?.name || <span className="text-amber-700 italic">Unassigned</span>}
                    </td>
                    <td className="py-3 px-3">
                      <select
                        onChange={(e) => {
                          const exp = experts.find((x) => x.id === e.target.value);
                          if (exp) handleAssignTicket(t.id, exp);
                        }}
                        defaultValue=""
                        className="px-2 py-1 bg-white border border-stone-200 rounded-lg text-xs"
                      >
                        <option value="" disabled>
                          Assign Expert...
                        </option>
                        {experts
                          .filter((x) => x.approvalStatus === 'approved')
                          .map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.name} ({x.district})
                            </option>
                          ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
