import React, { useState, useEffect } from 'react';
import { Header, NavTab, UserMode } from './components/Header';
import { LanguageModal } from './components/LanguageModal';
import { FarmerChat } from './components/FarmerChat';
import { CropImageModal } from './components/CropImageModal';
import { CropScannerView } from './components/CropScannerView';
import { AIVoiceAssistantView } from './components/AIVoiceAssistantView';
import { SchemesAndCalendarView } from './components/SchemesAndCalendarView';
import { ExpertSupportView } from './components/ExpertSupportView';
import { AboutUsView } from './components/AboutUsView';
import { EscalationModal } from './components/EscalationModal';
import { DemoGuideModal } from './components/DemoGuideModal';
import { AgriPlant3DScene } from './components/AgriPlant3DScene';
import { AgriWeatherTracker } from './components/AgriWeatherTracker';
import { LiveVoiceModal } from './components/LiveVoiceModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { DatabaseStatusModal } from './components/DatabaseStatusModal';
import { OfflineKnowledgeHubModal } from './components/OfflineKnowledgeHubModal';
import { HomePage } from './components/HomePage';
import { TapRippleProvider } from './components/common/TapRippleProvider';
import { getTickets, TICKET_EVENTS } from './db/ticketRepository';
import { ALL_LANGUAGES, getLanguageByCode } from './config/languages';
import { LanguageConfig } from './types/languages';
import { CropAnalysisResult } from './types/chat';
import { SupportTicket } from './types/ticket';

export default function App() {
  // Multilingual state (default to Hindi or persisted)
  const [currentLanguage, setCurrentLanguage] = useState<LanguageConfig>(() => {
    const saved = localStorage.getItem('kisan_sahayak_lang');
    return saved ? getLanguageByCode(saved) : ALL_LANGUAGES[0];
  });

  // Active view tab (defaults to Home Page)
  const [activeTab, setActiveTab] = useState<NavTab>('home');

  // User Mode: Farmer Mode vs Expert Mode
  const [userMode, setUserMode] = useState<UserMode>('farmer');

  // Modals
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [isEscalationModalOpen, setIsEscalationModalOpen] = useState(false);
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(false);
  const [isLiveVoiceOpen, setIsLiveVoiceOpen] = useState(false);
  const [isDatabaseModalOpen, setIsDatabaseModalOpen] = useState(false);
  const [isKnowledgeHubOpen, setIsKnowledgeHubOpen] = useState(false);
  const [is3DPlantLabOpen, setIs3DPlantLabOpen] = useState(false);

  // Escalation flow state
  const [escalationSummary, setEscalationSummary] = useState('');
  const [escalationCrop, setEscalationCrop] = useState('Wheat');
  const [escalationImage, setEscalationImage] = useState<string | undefined>(undefined);
  const [escalationObservations, setEscalationObservations] = useState('');

  // Ticket tracking state
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>('KS-2026-8492');
  const [openTicketsCount, setOpenTicketsCount] = useState(3);

  // Seed query for assistant
  const [externalSeedQuery, setExternalSeedQuery] = useState<string | null>(null);

  // Refresh ticket count using the dual persistence repository
  const refreshTickets = () => {
    getTickets()
      .then((data: SupportTicket[]) => {
        if (Array.isArray(data)) {
          const pending = data.filter((t) => t.status === 'Awaiting Expert Review' || t.status === 'Submitted');
          setOpenTicketsCount(pending.length);
        }
      })
      .catch((err) => {
        console.warn('Ticket refresh notice:', err);
      });
  };

  useEffect(() => {
    refreshTickets();

    const handleTicketsChanged = () => {
      refreshTickets();
    };

    window.addEventListener(TICKET_EVENTS.UPDATED, handleTicketsChanged);
    return () => {
      window.removeEventListener(TICKET_EVENTS.UPDATED, handleTicketsChanged);
    };
  }, [activeTab]);

  const handleSelectLanguage = (lang: LanguageConfig) => {
    setCurrentLanguage(lang);
    localStorage.setItem('kisan_sahayak_lang', lang.code);
  };

  const handleCropAnalysisComplete = (result: CropAnalysisResult, imageBase64: string) => {
    setEscalationCrop(result.cropName);
    setEscalationSummary(`${result.preliminaryAssessment} - Foliar symptoms observed`);
    setEscalationImage(imageBase64);
    setEscalationObservations(result.visualObservations.join('; '));
  };

  const handleTriggerEscalation = (
    cropName: string,
    issueSummary: string,
    imageBase64: string,
    observations: string
  ) => {
    setEscalationCrop(cropName);
    setEscalationSummary(issueSummary);
    setEscalationImage(imageBase64 || undefined);
    setEscalationObservations(observations);
    setIsEscalationModalOpen(true);
  };

  const handleTicketCreated = (ticket: SupportTicket) => {
    setSelectedTicketId(ticket.id);
    setOpenTicketsCount((prev) => prev + 1);
  };

  const handleSelectScenario = (
    scenario: 'tomato_blight' | 'wheat_rust' | 'pm_kisan' | 'expert_portal' | 'helpline'
  ) => {
    if (scenario === 'tomato_blight') {
      setActiveTab('crop_doctor');
    } else if (scenario === 'wheat_rust') {
      setActiveTab('chat');
      setExternalSeedQuery('मेरी गेहूं की फसल में पत्तियों पर पीले रंग की धारियां पड़ रही हैं और पौधे सूख रहे हैं। क्या यह रतुआ रोग (Yellow Rust) है? कृपया तुरंत विशेषज्ञ सलाह दें।');
    } else if (scenario === 'pm_kisan') {
      setActiveTab('schemes');
    } else if (scenario === 'expert_portal') {
      setUserMode('expert');
      setActiveTab('expert_support');
    } else if (scenario === 'helpline') {
      setActiveTab('voice_assistant');
    }
  };

  return (
    <TapRippleProvider>
      <div className="min-h-screen bg-stone-100 flex flex-col font-sans text-stone-900 selection:bg-emerald-600 selection:text-white">
        {/* Header with 8 Canonical Navigation Sections */}
        <Header
          currentLanguage={currentLanguage}
          onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userMode={userMode}
          setUserMode={setUserMode}
          openTicketsCount={openTicketsCount}
          onOpenLiveVoice={() => setIsLiveVoiceOpen(true)}
          onOpenDatabaseModal={() => setIsDatabaseModalOpen(true)}
          onOpenKnowledgeHub={() => setIsKnowledgeHubOpen(true)}
        />

        {/* Offline Connectivity Status & Emergency Hub Indicator */}
        <OfflineIndicator
          currentLanguage={currentLanguage}
          onOpenTicketTracker={(ticketId) => {
            setSelectedTicketId(ticketId);
            setActiveTab('expert_support');
          }}
          onOpenKnowledgeHub={() => setIsKnowledgeHubOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          {/* 1. Home */}
          {activeTab === 'home' && (
            <HomePage
              currentLanguage={currentLanguage}
              onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
              onStartChat={(prompt) => {
                if (prompt) setExternalSeedQuery(prompt);
                setActiveTab('chat');
              }}
              onOpenCropDoctor={() => setActiveTab('crop_doctor')}
              onOpenVoiceAssistant={() => setActiveTab('voice_assistant')}
              onOpenWeather={() => setActiveTab('weather')}
              onOpenSchemes={() => setActiveTab('schemes')}
              onOpenExpertSupport={() => setActiveTab('expert_support')}
              onOpenAboutUs={() => setActiveTab('about')}
              onOpenKnowledgeHub={() => setIsKnowledgeHubOpen(true)}
            />
          )}

          {/* 2. AI Farming Assistant */}
          {activeTab === 'chat' && (
            <FarmerChat
              currentLanguage={currentLanguage}
              onOpenCropModal={() => setIsCropModalOpen(true)}
              onOpenEscalationModal={(summary, img) => {
                if (summary) setEscalationSummary(summary);
                if (img) setEscalationImage(img);
                setIsEscalationModalOpen(true);
              }}
              onOpenTicketTracker={(ticketId) => {
                setSelectedTicketId(ticketId);
                setActiveTab('expert_support');
              }}
              externalSeedQuery={externalSeedQuery}
              onClearExternalSeedQuery={() => setExternalSeedQuery(null)}
              onOpenLiveVoice={() => setIsLiveVoiceOpen(true)}
              onOpenRealisticVisualizer={() => setActiveTab('crop_doctor')}
              onOpen3DPlant={() => setIs3DPlantLabOpen(true)}
              onOpenBioScience={() => setActiveTab('schemes')}
              onOpenWeather={() => setActiveTab('weather')}
            />
          )}

          {/* 3. Crop Doctor (Image Analysis) */}
          {activeTab === 'crop_doctor' && (
            <CropScannerView
              currentLanguage={currentLanguage}
              onTriggerEscalation={handleTriggerEscalation}
              onConsultAIInChat={(prompt: string) => {
                setExternalSeedQuery(prompt);
                setActiveTab('chat');
              }}
            />
          )}

          {/* 4. AI Live Voice Assistance */}
          {activeTab === 'voice_assistant' && (
            <AIVoiceAssistantView
              currentLanguage={currentLanguage}
              onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
              onEscalateToExpert={(summary) => {
                setEscalationCrop('Crop Inquiry');
                setEscalationSummary(summary);
                setIsEscalationModalOpen(true);
              }}
              onAskChatbot={(prompt) => {
                setExternalSeedQuery(prompt);
                setActiveTab('chat');
              }}
              onOpenTicketTracker={(ticketId) => {
                setSelectedTicketId(ticketId);
                setActiveTab('expert_support');
              }}
            />
          )}

          {/* 5. Weather & Advisory */}
          {activeTab === 'weather' && (
            <AgriWeatherTracker
              currentLanguage={currentLanguage}
              onAskAIAboutWeather={(prompt: string) => {
                setExternalSeedQuery(prompt);
                setActiveTab('chat');
              }}
            />
          )}

          {/* 6. Government Schemes & Crop Calendar */}
          {activeTab === 'schemes' && (
            <SchemesAndCalendarView
              currentLanguage={currentLanguage}
              onAskAboutScheme={(schemeName) => {
                setActiveTab('chat');
                setExternalSeedQuery(`Please provide eligibility, required documents, and benefit details for ${schemeName} in ${currentLanguage.name}.`);
              }}
              onAskAboutCropStage={(prompt) => {
                setActiveTab('chat');
                setExternalSeedQuery(prompt);
              }}
            />
          )}

          {/* 7. Expert Support (Farmer Tracking + Expert Portal) */}
          {activeTab === 'expert_support' && (
            <ExpertSupportView
              currentLanguage={currentLanguage}
              selectedTicketId={selectedTicketId}
              onSelectTicket={(id) => setSelectedTicketId(id)}
              onTriggerNewEscalation={() => setIsEscalationModalOpen(true)}
              initialMode={userMode}
            />
          )}

          {/* 8. About Us */}
          {activeTab === 'about' && (
            <AboutUsView
              onNavigateToTab={(tab) => setActiveTab(tab)}
              onOpen3DPlantPreview={() => setIs3DPlantLabOpen(true)}
            />
          )}
        </main>

        {/* Global Modals */}
        <LanguageModal
          isOpen={isLanguageModalOpen}
          onClose={() => setIsLanguageModalOpen(false)}
          currentLanguage={currentLanguage}
          onSelectLanguage={handleSelectLanguage}
        />

        <CropImageModal
          isOpen={isCropModalOpen}
          onClose={() => setIsCropModalOpen(false)}
          onAnalysisComplete={handleCropAnalysisComplete}
          onTriggerEscalation={handleTriggerEscalation}
        />

        <EscalationModal
          isOpen={isEscalationModalOpen}
          onClose={() => setIsEscalationModalOpen(false)}
          currentLanguage={currentLanguage}
          initialCrop={escalationCrop}
          initialSummary={escalationSummary}
          initialImage={escalationImage}
          initialObservations={escalationObservations}
          onTicketCreated={handleTicketCreated}
          onViewTicket={(ticketId) => {
            setSelectedTicketId(ticketId);
            setActiveTab('expert_support');
          }}
        />

        <DemoGuideModal
          isOpen={isDemoGuideOpen}
          onClose={() => setIsDemoGuideOpen(false)}
          onSelectScenario={handleSelectScenario}
        />

        {/* Live Voice Modal */}
        <LiveVoiceModal
          isOpen={isLiveVoiceOpen}
          onClose={() => setIsLiveVoiceOpen(false)}
          currentLanguage={currentLanguage}
        />

        {/* Persistent Database Status Modal */}
        <DatabaseStatusModal
          isOpen={isDatabaseModalOpen}
          onClose={() => setIsDatabaseModalOpen(false)}
          onDatabaseChanged={refreshTickets}
        />

        {/* Offline Field Knowledge Hub Modal (ICAR/KVK background sync articles) */}
        <OfflineKnowledgeHubModal
          isOpen={isKnowledgeHubOpen}
          onClose={() => setIsKnowledgeHubOpen(false)}
          currentLanguage={currentLanguage}
          onConsultAIInChat={(query: string) => {
            setIsKnowledgeHubOpen(false);
            setExternalSeedQuery(query);
            setActiveTab('chat');
          }}
        />

        {/* Secondary Educational Feature: 3D Plant Anatomy Lab (Optional Preview) */}
        {is3DPlantLabOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl border border-stone-200">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <div>
                  <h3 className="font-bold text-base text-stone-900">3D Plant Anatomy & Physiology (Educational Preview)</h3>
                  <p className="text-xs text-stone-500">Interactive 3D model for agronomic education</p>
                </div>
                <button
                  onClick={() => setIs3DPlantLabOpen(false)}
                  className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>

              <AgriPlant3DScene
                currentLanguage={currentLanguage}
                onConsultAI={(query: string) => {
                  setIs3DPlantLabOpen(false);
                  setExternalSeedQuery(query);
                  setActiveTab('chat');
                }}
                onTriggerEscalation={(part: string, symptom: string) => {
                  setIs3DPlantLabOpen(false);
                  setEscalationCrop('Wheat');
                  setEscalationSummary(`3D Inspection on ${part}: ${symptom}`);
                  setIsEscalationModalOpen(true);
                }}
              />
            </div>
          </div>
        )}
      </div>
    </TapRippleProvider>
  );
}
