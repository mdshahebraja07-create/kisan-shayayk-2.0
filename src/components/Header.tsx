import React, { useState } from 'react';
import {
  Home,
  MessageSquareText,
  Scan,
  Mic,
  CloudSun,
  Building2,
  UserCheck,
  Info,
  Globe,
  Database,
  Menu,
  X,
  Sprout,
  Lock,
  Users,
  Bell,
  BookOpen
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { PWAInstallButton } from './PWAInstallButton';

export type NavTab =
  | 'home'
  | 'chat'
  | 'crop_doctor'
  | 'voice_assistant'
  | 'weather'
  | 'schemes'
  | 'expert_support'
  | 'about';

export type UserMode = 'farmer' | 'expert';

interface HeaderProps {
  currentLanguage: LanguageConfig;
  onOpenLanguageModal: () => void;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  userMode: UserMode;
  setUserMode: (mode: UserMode) => void;
  openTicketsCount: number;
  onOpenLiveVoice?: () => void;
  onOpenDatabaseModal?: () => void;
  onOpenKnowledgeHub?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onOpenLanguageModal,
  activeTab,
  setActiveTab,
  userMode,
  setUserMode,
  openTicketsCount,
  onOpenLiveVoice,
  onOpenDatabaseModal,
  onOpenKnowledgeHub,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: {
    id: NavTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
    highlight?: boolean;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'AI Farming Assistant', icon: MessageSquareText },
    { id: 'crop_doctor', label: 'Crop Doctor', icon: Scan },
    { id: 'voice_assistant', label: 'AI Live Voice Assistance', icon: Mic },
    { id: 'weather', label: 'Weather & Advisory', icon: CloudSun },
    { id: 'schemes', label: 'Government Schemes', icon: Building2 },
    { id: 'expert_support', label: 'Expert Support', icon: UserCheck, badge: openTicketsCount, highlight: true },
    { id: 'about', label: 'About Us', icon: Info },
  ];

  const handleTabSelect = (tab: NavTab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  const handleToggleMode = () => {
    const nextMode = userMode === 'farmer' ? 'expert' : 'farmer';
    setUserMode(nextMode);
    if (nextMode === 'expert') {
      setActiveTab('expert_support');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo & Identity */}
          <div
            onClick={() => handleTabSelect('home')}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-800 flex items-center justify-center text-white shadow-sm group-hover:bg-emerald-900 transition-colors">
              <Sprout className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-lg sm:text-xl tracking-tight text-stone-900 group-hover:text-emerald-900 transition-colors">
                  KISAN SAHAYAK <span className="text-emerald-700">AI</span>
                </span>
                <span className="text-xs font-semibold text-emerald-800 hidden sm:inline">
                  · किसान सहायक
                </span>
              </div>
              <p className="text-[11px] text-stone-500 hidden md:block font-medium">
                One Call. Every Language. Smarter Farming.
              </p>
            </div>
          </div>

          {/* Desktop Navigation Bar: 8 Canonical Items */}
          <nav className="hidden xl:flex items-center space-x-1 bg-stone-100/90 p-1 rounded-2xl border border-stone-200/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabSelect(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer relative ${
                    isActive
                      ? item.highlight
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-emerald-800 text-white shadow-xs'
                      : item.highlight
                      ? 'text-amber-900 hover:bg-amber-100/70'
                      : 'text-stone-700 hover:text-stone-950 hover:bg-stone-200/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 text-[9px] font-black rounded-full bg-amber-500 text-white leading-none">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls: Mode Switch, Language, Voice CTA, PWA */}
          <div className="flex items-center space-x-2">
            {/* User Mode Toggle: Farmer Mode vs Expert Mode */}
            <button
              onClick={handleToggleMode}
              className={`hidden sm:flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                userMode === 'expert'
                  ? 'bg-amber-100 border-amber-300 text-amber-950'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:bg-emerald-100'
              }`}
              title="Switch between Farmer Mode and Expert Portal Mode"
            >
              {userMode === 'expert' ? (
                <>
                  <Lock className="w-3 h-3 text-amber-700" />
                  <span>Expert Mode</span>
                </>
              ) : (
                <>
                  <Users className="w-3 h-3 text-emerald-700" />
                  <span>Farmer Mode</span>
                </>
              )}
            </button>

            {/* Farmer Prescription Alert Bell */}
            <button
              onClick={() => setActiveTab('expert_support')}
              className="relative p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition-colors cursor-pointer"
              title="View Expert Prescriptions & Complaint Alerts"
            >
              <Bell className="w-4 h-4 text-amber-700" />
              <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1.5 right-1.5 animate-pulse" />
            </button>

            {/* Language Selector */}
            <button
              onClick={onOpenLanguageModal}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl border border-stone-200 text-xs font-medium transition-colors cursor-pointer"
              title="Change Language (22 Indian Languages + Bhojpuri)"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-700" />
              <span className="font-bold text-xs">{currentLanguage.nativeName}</span>
            </button>

            {/* PWA Install Button */}
            <PWAInstallButton />

            {/* Offline Field Knowledge Hub */}
            {onOpenKnowledgeHub && (
              <button
                onClick={onOpenKnowledgeHub}
                className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer shadow-2xs"
                title="Offline Field Knowledge Hub (Cached ICAR/KVK articles for remote fields)"
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                <span className="hidden md:inline font-bold">Field Hub</span>
              </button>
            )}

            {/* Database & Architecture Status */}
            {onOpenDatabaseModal && (
              <button
                onClick={onOpenDatabaseModal}
                className="p-1.5 sm:px-2 sm:py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
                title="Database & Storage Status"
              >
                <Database className="w-3.5 h-3.5 text-stone-600" />
                <span className="hidden md:inline font-bold">DB</span>
              </button>
            )}

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Quick Navigation Strip */}
        <div className="flex xl:hidden items-center py-2 border-t border-stone-200 overflow-x-auto space-x-1 text-xs no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabSelect(item.id)}
                className={`px-3 py-1 rounded-lg font-bold whitespace-nowrap cursor-pointer transition-colors flex items-center space-x-1 shrink-0 ${
                  isActive
                    ? item.highlight
                      ? 'bg-amber-600 text-white'
                      : 'bg-emerald-800 text-white'
                    : item.highlight
                    ? 'text-amber-900 bg-amber-50'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-1 px-1 py-0.2 text-[8px] font-black rounded-full bg-amber-500 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Full Overlay Drawer */}
        {isMobileMenuOpen && (
          <div className="xl:hidden fixed inset-x-0 top-26 bg-white/98 backdrop-blur-md border-b border-stone-200 shadow-xl p-4 z-50 animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
            <div className="space-y-1">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                  Navigation
                </span>
                <button
                  onClick={handleToggleMode}
                  className="text-xs font-bold text-emerald-800 underline flex items-center space-x-1"
                >
                  <span>Switch to {userMode === 'farmer' ? 'Expert Mode' : 'Farmer Mode'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleTabSelect(item.id)}
                      className={`w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                        isActive
                          ? item.highlight
                            ? 'bg-amber-600 text-white'
                            : 'bg-emerald-800 text-white'
                          : 'text-stone-800 hover:bg-stone-100'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-white">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenLanguageModal();
                }}
                className="text-xs font-bold text-emerald-800 flex items-center space-x-1.5"
              >
                <Globe className="w-4 h-4 text-emerald-700" />
                <span>Language: {currentLanguage.nativeName}</span>
              </button>

              <div className="flex items-center space-x-2">
                {onOpenKnowledgeHub && (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenKnowledgeHub();
                    }}
                    className="px-2.5 py-1.5 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-xl flex items-center space-x-1 border border-emerald-300"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Field Hub</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleTabSelect('voice_assistant');
                  }}
                  className="px-3 py-1.5 bg-emerald-800 text-white text-xs font-bold rounded-xl flex items-center space-x-1"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Voice Assistant</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
