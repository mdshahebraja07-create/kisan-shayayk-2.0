import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WifiOff, Wifi, RefreshCw, AlertCircle, CheckCircle2, BookOpen, X } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { OfflineGuideModal } from './OfflineGuideModal';
import { LanguageConfig } from '../types/languages';

interface OfflineIndicatorProps {
  currentLanguage: LanguageConfig;
  onOpenTicketTracker?: (ticketId: string) => void;
  onOpenKnowledgeHub?: () => void;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  currentLanguage,
  onOpenTicketTracker,
  onOpenKnowledgeHub,
}) => {
  const {
    isOnline,
    wasOffline,
    queuedTicketsCount,
    lastSyncResult,
    manualSync,
    dismissReconnectedBanner,
  } = useOnlineStatus();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncClick = async () => {
    setIsSyncing(true);
    await manualSync();
    setIsSyncing(false);
  };

  return (
    <>
      <AnimatePresence>
        {/* Offline Persistent Warning Banner */}
        {!isOnline && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 text-white border-b border-amber-600/50 shadow-sm"
          >
            <div className="max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap gap-2 text-xs">
              <div className="flex items-center space-x-2">
                <span className="p-1 rounded bg-amber-950/60 text-amber-300">
                  <WifiOff className="w-4 h-4 animate-pulse" />
                </span>
                <span className="font-bold">
                  Offline Mode Active:
                </span>
                <span className="hidden sm:inline text-amber-100">
                  You are in an area with low or no cellular connectivity. Cached expert advice, tickets, and emergency helplines remain accessible.
                </span>
                <span className="sm:hidden text-amber-100">
                  Cached advice and emergency helplines are available.
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {queuedTicketsCount > 0 && (
                  <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-200 font-bold border border-amber-500/40 text-[11px]">
                    {queuedTicketsCount} offline draft(s)
                  </span>
                )}

                {onOpenKnowledgeHub && (
                  <button
                    onClick={onOpenKnowledgeHub}
                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors flex items-center space-x-1 shadow-2xs"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Field Knowledge Hub</span>
                  </button>
                )}

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg transition-colors flex items-center space-x-1 shadow-2xs"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Offline Emergency Hub</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Back Online Reconnection Banner */}
        {isOnline && wasOffline && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-emerald-700 text-white border-b border-emerald-600 shadow-sm"
          >
            <div className="max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="p-1 rounded bg-emerald-800 text-emerald-200">
                  <Wifi className="w-4 h-4" />
                </span>
                <span className="font-bold">Connection Restored:</span>
                <span className="text-emerald-100">
                  Live Gemini 3.8 AI assistant and radar are active.
                  {lastSyncResult && lastSyncResult.synced > 0 && (
                    ` Synced ${lastSyncResult.synced} offline tickets to certified agronomists.`
                  )}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSyncClick}
                  disabled={isSyncing}
                  className="px-2.5 py-1 bg-emerald-800 hover:bg-emerald-900 text-emerald-100 rounded-lg font-medium flex items-center space-x-1"
                >
                  <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Sync Now</span>
                </button>

                <button
                  onClick={dismissReconnectedBanner}
                  className="p-1 text-emerald-200 hover:text-white rounded"
                  aria-label="Dismiss"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offline Guide & Emergency Hub Modal */}
      <OfflineGuideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentLanguage={currentLanguage}
        onOpenTicketTracker={onOpenTicketTracker}
      />
    </>
  );
};
