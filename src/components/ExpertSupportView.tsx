import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  Search,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Lock,
  FileText,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Users,
  Bell,
  LogOut,
  Building2,
  Key
} from 'lucide-react';
import { TicketTrackerModal } from './TicketTrackerModal';
import { ExpertDashboard } from './ExpertDashboard';
import { AdminManagementConsole } from './AdminManagementConsole';
import { ExpertAuthModal } from './ExpertAuthModal';
import { LanguageConfig } from '../types/languages';
import {
  getCurrentUser,
  logoutToFarmerMode,
  getFarmerNotifications,
  markNotificationAsRead,
  AUTH_EVENTS
} from '../db/authRepository';
import { CurrentUser, FarmerNotification } from '../types/auth';

interface ExpertSupportViewProps {
  currentLanguage: LanguageConfig;
  selectedTicketId?: string | null;
  onSelectTicket?: (id: string) => void;
  onTriggerNewEscalation?: () => void;
  initialMode?: 'farmer' | 'expert';
}

export const ExpertSupportView: React.FC<ExpertSupportViewProps> = ({
  currentLanguage,
  selectedTicketId,
  onSelectTicket,
  onTriggerNewEscalation,
  initialMode = 'farmer',
}) => {
  const [user, setUser] = useState<CurrentUser>(getCurrentUser());
  const [activeTab, setActiveTab] = useState<'track' | 'notifications'>('track');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminConsoleOpen, setIsAdminConsoleOpen] = useState(false);
  const [notifications, setNotifications] = useState<FarmerNotification[]>(getFarmerNotifications());

  const refreshState = () => {
    setUser(getCurrentUser());
    setNotifications(getFarmerNotifications());
  };

  useEffect(() => {
    refreshState();

    const handleAuthChange = () => refreshState();
    window.addEventListener(AUTH_EVENTS.USER_CHANGED, handleAuthChange);
    window.addEventListener(AUTH_EVENTS.NOTIFICATIONS_CHANGED, handleAuthChange);

    return () => {
      window.removeEventListener(AUTH_EVENTS.USER_CHANGED, handleAuthChange);
      window.removeEventListener(AUTH_EVENTS.NOTIFICATIONS_CHANGED, handleAuthChange);
    };
  }, []);

  const handleOpenExpertMode = () => {
    if (user.role === 'expert') {
      // Already authenticated
    } else {
      // Require authentication
      setIsAuthModalOpen(true);
    }
  };

  const handleNotificationClick = (notif: FarmerNotification) => {
    markNotificationAsRead(notif.id);
    if (onSelectTicket) {
      onSelectTicket(notif.complaintId);
    }
    setActiveTab('track');
  };

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="py-6 sm:py-8 space-y-8 max-w-7xl mx-auto">
      {/* 1. Top Navigation Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-800">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              <span>Human-in-the-Loop Scientific Extension</span>
              <span className="text-stone-300">·</span>
              <span>Krishi Vigyan Kendra (KVK) Network</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
              Agricultural Expert Support & Complaint Management
            </h1>
            <p className="text-sm sm:text-base text-stone-600 max-w-3xl">
              Track agricultural complaints with unique tracking IDs, inspect verified expert prescriptions, 
              or log in as an authorized KVK agricultural scientist.
            </p>
          </div>

          {/* Role Mode Indicators */}
          <div className="flex items-center space-x-1.5 bg-stone-100 p-1.5 rounded-2xl border border-stone-200 self-start md:self-auto shrink-0">
            {user.role === 'farmer' ? (
              <>
                <button
                  onClick={() => setActiveTab('track')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                    activeTab === 'track' ? 'bg-emerald-800 text-white shadow-xs' : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Farmer Mode</span>
                </button>

                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-1.5 relative ${
                    activeTab === 'notifications' ? 'bg-emerald-800 text-white shadow-xs' : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  <span>Alerts</span>
                  {unreadNotifCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] font-black rounded-full bg-amber-500 text-white">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-1.5 text-amber-900 bg-amber-100/70 hover:bg-amber-100 border border-amber-200"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-700" />
                  <span>Expert Login</span>
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1.5 text-xs font-bold text-amber-900 bg-amber-100 rounded-xl flex items-center space-x-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Logged in: {user.role === 'expert' ? user.profile.name : 'Directorate Admin'}</span>
                </span>
                <button
                  onClick={() => {
                    logoutToFarmerMode();
                    setIsAdminConsoleOpen(false);
                  }}
                  className="px-3 py-1.5 text-xs font-bold bg-white text-stone-700 border border-stone-200 rounded-xl hover:bg-stone-50 cursor-pointer flex items-center space-x-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Exit</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Responsible Notice */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 text-xs text-stone-700 flex items-start space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Farmer Data Protection:</strong> Only information consented to by the farmer is visible to assigned scientists. 
            Official prescriptions carry the scientist's registration number and institutional affiliation.
          </p>
        </div>
      </div>

      {/* 2. RENDER ACTIVE ROLE VIEW */}
      {isAdminConsoleOpen || user.role === 'admin' ? (
        <AdminManagementConsole
          onReturnToDashboard={() => {
            setIsAdminConsoleOpen(false);
            if (user.role === 'admin') logoutToFarmerMode();
          }}
        />
      ) : user.role === 'expert' ? (
        <ExpertDashboard
          onReturnToFarmer={() => logoutToFarmerMode()}
          onOpenAdminConsole={() => setIsAdminConsoleOpen(true)}
        />
      ) : (
        /* Farmer Mode Sub-tabs */
        <div className="space-y-6">
          {activeTab === 'notifications' ? (
            /* Farmer Notifications Center */
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <h3 className="font-bold text-base text-stone-900 flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-amber-700" />
                  <span>Expert Prescriptions & Complaint Alerts</span>
                </h3>
                <span className="text-xs text-stone-500 font-medium">
                  {notifications.length} updates
                </span>
              </div>

              {notifications.length > 0 ? (
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => handleNotificationClick(notif)}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        notif.read
                          ? 'border-stone-200 bg-stone-50/70'
                          : 'border-emerald-500 bg-emerald-50/60 shadow-xs'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-stone-900">
                            {notif.complaintId}
                          </span>
                          {!notif.read && (
                            <span className="px-2 py-0.2 rounded-full bg-emerald-600 text-white text-[9px] font-bold">
                              NEW
                            </span>
                          )}
                          <span className="text-xs font-bold text-stone-900">{notif.title}</span>
                        </div>
                        <p className="text-xs text-stone-700 leading-relaxed">{notif.message}</p>
                        <p className="text-[10px] text-stone-400">
                          {new Date(notif.timestamp).toLocaleString()}
                        </p>
                      </div>

                      <button className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center space-x-1 shrink-0 self-start sm:self-auto">
                        <span>View Prescription</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-stone-400 text-xs">
                  No notifications yet. When an agricultural expert issues a prescription, it will appear here.
                </div>
              )}
            </div>
          ) : (
            /* Ticket Tracker Main View */
            <TicketTrackerModal
              currentLanguage={currentLanguage}
              selectedTicketId={selectedTicketId}
              onSelectTicket={onSelectTicket}
              onOpenExpertPortal={() => setIsAuthModalOpen(true)}
            />
          )}
        </div>
      )}

      {/* Expert Auth Modal */}
      <ExpertAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(expert) => {
          refreshState();
        }}
        onAdminLoginSuccess={() => {
          setIsAdminConsoleOpen(true);
          refreshState();
        }}
      />
    </div>
  );
};
