import React, { useState, useEffect } from 'react';
import {
  Database,
  Cloud,
  CheckCircle2,
  Download,
  Upload,
  RefreshCw,
  X,
  Server,
  Layers,
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import {
  getDatabaseStats,
  exportDatabaseDump,
  importDatabaseDump,
  resetDatabaseToSeed,
  DatabaseStats,
} from '../db/kisanDatabase';
import { syncQueuedDatabaseActions } from '../db/ticketRepository';
import { AnimatedArrow } from './common/AnimatedArrow';

interface DatabaseStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDatabaseChanged?: () => void;
}

export const DatabaseStatusModal: React.FC<DatabaseStatusModalProps> = ({
  isOpen,
  onClose,
  onDatabaseChanged,
}) => {
  const [stats, setStats] = useState<DatabaseStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const fetchStats = async () => {
    try {
      const data = await getDatabaseStats();
      setStats(data);
    } catch (e) {
      console.warn('Failed to fetch DB stats:', e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchStats();
      setStatusMessage(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleExport = async () => {
    try {
      setIsLoading(true);
      const json = await exportDatabaseDump();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kisan_sahayak_db_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatusMessage('Database exported successfully as JSON!');
      setIsError(false);
    } catch (err: any) {
      setStatusMessage('Export failed: ' + err?.message);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      const text = await file.text();
      const result = await importDatabaseDump(text);
      setStatusMessage(`Restored ${result.ticketsRestored} tickets into IndexedDB successfully!`);
      setIsError(false);
      await fetchStats();
      if (onDatabaseChanged) onDatabaseChanged();
    } catch (err: any) {
      setStatusMessage('Import failed: ' + err?.message);
      setIsError(true);
    } finally {
      setIsLoading(false);
      e.target.value = '';
    }
  };

  const handleResetToSeed = async () => {
    if (!window.confirm('Reset database tickets to certified ICAR baseline seed data?')) return;
    try {
      setIsLoading(true);
      const count = await resetDatabaseToSeed();
      setStatusMessage(`Reset to ${count} certified ICAR seed tickets.`);
      setIsError(false);
      await fetchStats();
      if (onDatabaseChanged) onDatabaseChanged();
    } catch (err: any) {
      setStatusMessage('Reset failed: ' + err?.message);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncQueue = async () => {
    try {
      setIsLoading(true);
      const res = await syncQueuedDatabaseActions();
      setStatusMessage(`Sync completed: ${res.synced} actions uploaded, ${res.remaining} pending.`);
      setIsError(false);
      await fetchStats();
      if (onDatabaseChanged) onDatabaseChanged();
    } catch (err: any) {
      setStatusMessage('Sync failed: ' + err?.message);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-emerald-100 flex flex-col space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-gray-900 text-lg flex items-center space-x-2">
                <span>Database & Netlify Architecture</span>
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                Dual-Persistence: Local IndexedDB + Netlify Serverless Cloud
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div
            className={`p-3 rounded-2xl text-xs font-semibold flex items-center space-x-2 ${
              isError
                ? 'bg-red-50 text-red-800 border border-red-200'
                : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
            }`}
          >
            {isError ? (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            )}
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Database Stats Card */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
              Tickets
            </span>
            <span className="text-xl font-black text-gray-900">
              {stats?.ticketsCount ?? 0}
            </span>
            <span className="text-[10px] text-emerald-700 font-medium block mt-0.5">
              Dual-Persisted
            </span>
          </div>

          <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
              Offline Queue
            </span>
            <span className="text-xl font-black text-amber-700">
              {stats?.offlineQueueCount ?? 0}
            </span>
            <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
              Pending Sync
            </span>
          </div>

          <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
              Weather Snaps
            </span>
            <span className="text-xl font-black text-sky-700">
              {stats?.weatherSnapshotsCount ?? 0}
            </span>
            <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
              Cached Forecasts
            </span>
          </div>

          <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
              DB Engine
            </span>
            <span className="text-sm font-black text-emerald-800 truncate block">
              IndexedDB v{stats?.version || 2}
            </span>
            <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
              Browser Storage
            </span>
          </div>
        </div>

        {/* Netlify Readiness Checklist */}
        <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-2.5">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-950">
            <Cloud className="w-4 h-4 text-emerald-700" />
            <span>Netlify Deployment Architecture</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>SPA Route Fallback (public/_redirects)</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>netlify.toml Build & PWA Headers</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Serverless Functions (/api/tickets)</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Zero Data Loss on Static Deploy</span>
            </div>
          </div>
        </div>

        {/* Backup & Database Maintenance Controls */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-gray-900 block">
            Database Operations & Sync
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={handleExport}
              disabled={isLoading}
              className="py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700" />
              <span>Export Full Database (JSON)</span>
            </button>

            <label className="py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-emerald-700" />
              <span>Import Backup JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>

            <button
              onClick={handleSyncQueue}
              disabled={isLoading}
              className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Sync Offline Queue</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>

            <button
              onClick={handleResetToSeed}
              disabled={isLoading}
              className="py-2.5 px-3 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>Reset to Certified ICAR Seed</span>
            </button>
          </div>
        </div>

        {/* Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
