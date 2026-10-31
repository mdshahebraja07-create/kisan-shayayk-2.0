import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LanguageModal } from './components/LanguageModal';
import { FarmerChat } from './components/FarmerChat';
import { CropImageModal } from './components/CropImageModal';
import { EscalationModal } from './components/EscalationModal';
import { TicketTrackerModal } from './components/TicketTrackerModal';
import { ExpertDashboard } from './components/ExpertDashboard';
import { HelplineSimulatorModal } from './components/HelplineSimulatorModal';
import { MandiAndSchemesModal } from './components/MandiAndSchemesModal';
import { DemoGuideModal } from './components/DemoGuideModal';
import { RealisticCropVisualizer } from './components/RealisticCropVisualizer';
import { AgriPlant3DScene } from './components/AgriPlant3DScene';
import { BioScienceLab } from './components/BioScienceLab';
import { AgriWeatherTracker } from './components/AgriWeatherTracker';
import { LiveVoiceModal } from './components/LiveVoiceModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { DatabaseStatusModal } from './components/DatabaseStatusModal';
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

  // Active view tab (defaults to clear vision Home Page)
  const [activeTab, setActiveTab] = useState<
    'home' | 'chat' | 'tickets' | 'expert' | 'helpline' | 'schemes' | 'visuals' | '3d_plant' | 'science' | 'weather'
  >('home');

  // Modals
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [isEscalationModalOpen, setIsEscalationModalOpen] = useState(false);
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(false);
  const [isLiveVoiceOpen, setIsLiveVoiceOpen] = useState(false);
  const [isDatabaseModalOpen, setIsDatabaseModalOpen] = useState(false);

  // Escalation flow state
  const [escalationSummary, setEscalationSummary] = useState('');
  const [escalationCrop, setEscalationCrop] = useState('Wheat');
  const [escalationImage, setEscalationImage] = useState<string | undefined>(undefined);
  const [escalationObservations, setEscalationObservations] = useState('');

  // Ticket tracking state
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>('KS-2026-8492');
  const [openTicketsCount, setOpenTicketsCount] = useState(3);

  // Seed query for assistant (from Schemes, Bio-Science, or Demo Guide)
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
      setActiveTab('chat');
      setIsCropModalOpen(true);
    } else if (scenario === 'wheat_rust') {
      setActiveTab('chat');
      setExternalSeedQuery('मेरी गेहूं की फसल में पत्तियों पर पीले रंग की धारियां पड़ रही हैं और पौधे सूख रहे हैं। क्या यह रतुआ रोग (Yellow Rust) है? कृपया तुरंत विशेषज्ञ सलाह दें।');
    } else if (scenario === 'pm_kisan') {
      setActiveTab('chat');
      setExternalSeedQuery('What are the official eligibility guidelines and next instalment date for PM-KISAN scheme?');
    } else if (scenario === 'expert_portal') {
      setActiveTab('expert');
    } else if (scenario === 'helpline') {
      setActiveTab('helpline');
    }
  };

  return (
    <TapRippleProvider>
      <div className="min-h-screen bg-stone-100 flex flex-col font-sans text-gray-900 selection:bg-emerald-500 selection:text-white">
        {/* Header */}
        <Header
          currentLanguage={currentLanguage}
          onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenDemoGuide={() => setIsDemoGuideOpen(true)}
          openTicketsCount={openTicketsCount}
          onOpenLiveVoice={() => setIsLiveVoiceOpen(true)}
          onOpenDatabaseModal={() => setIsDatabaseModalOpen(true)}
        />

      {/* Offline Connectivity Status & Emergency Hub Indicator */}
      <OfflineIndicator
        currentLanguage={currentLanguage}
        onOpenTicketTracker={(ticketId) => {
          setSelectedTicketId(ticketId);
          setActiveTab('tickets');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        {activeTab === 'home' && (
          <HomePage
            currentLanguage={currentLanguage}
            onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
            onStartChat={(prompt) => {
              if (prompt) setExternalSeedQuery(prompt);
              setActiveTab('chat');
            }}
            onOpenCropScanner={() => setIsCropModalOpen(true)}
            onOpenLiveVoice={() => setIsLiveVoiceOpen(true)}
            onOpenWeather={() => setActiveTab('weather')}
            onOpenTickets={() => setActiveTab('tickets')}
            onOpenSchemes={() => setActiveTab('schemes')}
            onOpen3DPlant={() => setActiveTab('3d_plant')}
            onOpenBioScience={() => setActiveTab('science')}
            onOpenHelpline={() => setActiveTab('helpline')}
          />
        )}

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
              setActiveTab('tickets');
            }}
            externalSeedQuery={externalSeedQuery}
            onClearExternalSeedQuery={() => setExternalSeedQuery(null)}
            onOpenLiveVoice={() => setIsLiveVoiceOpen(true)}
            onOpenRealisticVisualizer={() => setActiveTab('visuals')}
            onOpen3DPlant={() => setActiveTab('3d_plant')}
            onOpenBioScience={() => setActiveTab('science')}
            onOpenWeather={() => setActiveTab('weather')}
          />
        )}

        {activeTab === 'weather' && (
          <AgriWeatherTracker
            currentLanguage={currentLanguage}
            onAskAIAboutWeather={(prompt: string) => {
              setExternalSeedQuery(prompt);
              setActiveTab('chat');
            }}
          />
        )}

        {activeTab === 'visuals' && (
          <RealisticCropVisualizer
            currentLanguage={currentLanguage}
            onAskAIAboutDisease={(prompt: string) => {
              setExternalSeedQuery(prompt);
              setActiveTab('chat');
            }}
            onOpen3DPlant={() => setActiveTab('3d_plant')}
            onOpenBioScience={() => setActiveTab('science')}
          />
        )}

        {activeTab === '3d_plant' && (
          <div className="py-6">
            <AgriPlant3DScene
              currentLanguage={currentLanguage}
              onConsultAI={(query: string) => {
                setExternalSeedQuery(query);
                setActiveTab('chat');
              }}
              onTriggerEscalation={(part: string, symptom: string) => {
                setEscalationCrop('Wheat');
                setEscalationSummary(`3D Inspection on ${part}: ${symptom}`);
                setIsEscalationModalOpen(true);
              }}
            />
          </div>
        )}

        {activeTab === 'science' && (
          <BioScienceLab
            currentLanguage={currentLanguage}
            onAskChemicalQuery={(prompt: string) => {
              setExternalSeedQuery(prompt);
              setActiveTab('chat');
            }}
          />
        )}

        {activeTab === 'tickets' && (
          <TicketTrackerModal
            currentLanguage={currentLanguage}
            selectedTicketId={selectedTicketId}
            onSelectTicket={(id) => setSelectedTicketId(id)}
            onOpenExpertPortal={() => setActiveTab('expert')}
          />
        )}

        {activeTab === 'expert' && (
          <ExpertDashboard
            onReturnToFarmer={() => setActiveTab('chat')}
          />
        )}

        {activeTab === 'helpline' && (
          <HelplineSimulatorModal
            currentLanguage={currentLanguage}
          />
        )}

        {activeTab === 'schemes' && (
          <MandiAndSchemesModal
            currentLanguage={currentLanguage}
            onAskAboutScheme={(schemeName) => {
              setActiveTab('chat');
              setExternalSeedQuery(`Please provide complete eligibility, required documents, and benefit details for ${schemeName} in ${currentLanguage.name}.`);
            }}
          />
        )}
      </main>

      {/* Modals */}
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
          setActiveTab('tickets');
        }}
      />

      <DemoGuideModal
        isOpen={isDemoGuideOpen}
        onClose={() => setIsDemoGuideOpen(false)}
        onSelectScenario={handleSelectScenario}
      />

      {/* Real-time Voice Modal with Gemini 3.8 Live API */}
      <LiveVoiceModal
        isOpen={isLiveVoiceOpen}
        onClose={() => setIsLiveVoiceOpen(false)}
        currentLanguage={currentLanguage}
      />

      {/* Persistent Database & Netlify Architecture Modal */}
      <DatabaseStatusModal
        isOpen={isDatabaseModalOpen}
        onClose={() => setIsDatabaseModalOpen(false)}
        onDatabaseChanged={refreshTickets}
      />
    </div>
  </TapRippleProvider>
  );
}
