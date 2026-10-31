import React from 'react';
import { Home, Sprout, Globe, ShieldAlert, PhoneCall, FileText, CheckCircle2, UserCheck, HelpCircle, Database } from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { PWAInstallButton } from './PWAInstallButton';
import { AnimatedArrow } from './common/AnimatedArrow';

interface HeaderProps {
  currentLanguage: LanguageConfig;
  onOpenLanguageModal: () => void;
  activeTab: 'home' | 'chat' | 'tickets' | 'expert' | 'helpline' | 'schemes' | 'visuals' | '3d_plant' | 'science' | 'weather';
  setActiveTab: (tab: 'home' | 'chat' | 'tickets' | 'expert' | 'helpline' | 'schemes' | 'visuals' | '3d_plant' | 'science' | 'weather') => void;
  onOpenDemoGuide: () => void;
  openTicketsCount: number;
  onOpenLiveVoice?: () => void;
  onOpenDatabaseModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onOpenLanguageModal,
  activeTab,
  setActiveTab,
  onOpenDemoGuide,
  openTicketsCount,
  onOpenLiveVoice,
  onOpenDatabaseModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Branding */}
          <div 
            onClick={() => setActiveTab('home')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-emerald-100" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-gray-900 group-hover:text-emerald-800 transition-colors">
                  Kisan Sahayak <span className="text-emerald-600">AI</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  किसान सहायक
                </span>
              </div>
              <p className="text-xs text-gray-500 hidden sm:block font-medium">
                One Call. Every Language. Smarter Farming.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden lg:flex items-center space-x-1 bg-emerald-50/80 p-1 rounded-xl border border-emerald-100/60">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <Sprout className="w-4 h-4" />
              <span>Chatbot</span>
            </button>

            <button
              onClick={() => setActiveTab('weather')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'weather'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-sky-400" />
              <span>Agri Weather</span>
            </button>

            <button
              onClick={() => setActiveTab('visuals')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'visuals'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Visuals</span>
            </button>

            <button
              onClick={() => setActiveTab('3d_plant')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === '3d_plant'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <Sprout className="w-4 h-4 text-emerald-300" />
              <span>3D Plant</span>
            </button>

            <button
              onClick={() => setActiveTab('science')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'science'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Bio-Science</span>
            </button>

            <button
              onClick={() => setActiveTab('schemes')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'schemes'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Schemes & Mandi</span>
            </button>

            <button
              onClick={() => setActiveTab('tickets')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 relative ${
                activeTab === 'tickets'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <span>Track Ticket</span>
              {openTicketsCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-amber-500 text-white">
                  {openTicketsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('helpline')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'helpline'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-100/70'
              }`}
            >
              <PhoneCall className="w-4 h-4" />
              <span>Helpline</span>
            </button>

            <button
              onClick={() => setActiveTab('expert')}
              className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'expert'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-amber-900 hover:bg-amber-100/80'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Expert Portal</span>
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Live Voice Button (Gemini 3.8 Live API) */}
            {onOpenLiveVoice && (
              <button
                onClick={onOpenLiveVoice}
                className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-emerald-700/25 transition-transform hover:scale-105 active:scale-95"
                title="Start Real-time Live Voice Conversation with Gemini 3.8 Live"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                </span>
                <span className="hidden sm:inline">Live Voice</span>
              </button>
            )}

            {/* PWA Install Button */}
            <PWAInstallButton />

            {/* Language Selector Pill */}
            <button
              onClick={onOpenLanguageModal}
              className="flex items-center space-x-2 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl border border-emerald-200 text-sm font-medium transition-colors shadow-2xs group"
              title="Change Language (22 Official Indian Languages Available)"
            >
              <Globe className="w-4 h-4 text-emerald-600 group-hover:rotate-12 transition-transform" />
              <div className="text-left leading-tight">
                <span className="font-bold block text-xs sm:text-sm">{currentLanguage.nativeName}</span>
                <span className="text-[10px] text-emerald-700 hidden sm:inline">{currentLanguage.name}</span>
              </div>
            </button>

            {/* Database & Netlify Architecture Button */}
            {onOpenDatabaseModal && (
              <button
                onClick={onOpenDatabaseModal}
                className="p-2 sm:px-2.5 sm:py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-transform hover:scale-105 active:scale-95"
                title="Database & Netlify Deployment Readiness"
              >
                <Database className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span className="hidden md:inline font-bold">DB</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse hidden sm:inline" />
              </button>
            )}

            {/* Demo Guide Button */}
            <button
              onClick={onOpenDemoGuide}
              className="p-2 sm:px-2.5 sm:py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-transform hover:scale-105 active:scale-95"
              title="Judge & Tester Demo Guide"
            >
              <HelpCircle className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">Guide</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex lg:hidden items-center justify-between py-2 border-t border-emerald-100/70 overflow-x-auto space-x-2 text-xs">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap cursor-pointer ${
              activeTab === 'home' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap cursor-pointer ${
              activeTab === 'chat' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Chatbot
          </button>
          <button
            onClick={() => setActiveTab('weather')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'weather' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Agri Weather
          </button>
          <button
            onClick={() => setActiveTab('visuals')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'visuals' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Visuals
          </button>
          <button
            onClick={() => setActiveTab('3d_plant')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === '3d_plant' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            3D Plant Lab
          </button>
          <button
            onClick={() => setActiveTab('science')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'science' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Bio-Science
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'tickets' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Tickets ({openTicketsCount})
          </button>
          <button
            onClick={() => setActiveTab('schemes')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'schemes' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Schemes & Mandi
          </button>
          <button
            onClick={() => setActiveTab('helpline')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'helpline' ? 'bg-emerald-700 text-white' : 'text-gray-700'
            }`}
          >
            Helpline
          </button>
          <button
            onClick={() => setActiveTab('expert')}
            className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
              activeTab === 'expert' ? 'bg-amber-600 text-white' : 'text-amber-900 bg-amber-50'
            }`}
          >
            Expert Portal
          </button>
        </div>
      </div>
    </header>
  );
};
