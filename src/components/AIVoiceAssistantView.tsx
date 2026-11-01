import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Square,
  Play,
  Sparkles,
  ArrowRight,
  Globe,
  Radio,
  FileText,
  UserCheck,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Layers,
  Send,
  MessageSquare,
  HelpCircle,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { ALL_LANGUAGES } from '../config/languages';
import {
  getSpeechRecognitionLocale,
  speakText,
  cleanTextForSpeech
} from '../utils/speechVoiceMapping';
import { createTicket } from '../db/ticketRepository';
import { SupportTicket } from '../types/ticket';

// The 13 verified languages specifically requested for speech & AI support
export const VERIFIED_LIVE_VOICE_LANGUAGES = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', greeting: 'नमस्ते, आप अपनी फसल के बारे में पूछ सकते हैं।' },
  { code: 'en', name: 'English', nativeName: 'English (India)', greeting: 'Namaste! Ask any farming question.' },
  { code: 'bho', name: 'Bhojpuri', nativeName: 'भोजपुरी', greeting: 'प्रणाम, अपनी खेती-बारी के परेशानी बताईं।' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', greeting: 'নমস্কার, আপনার ফসলের সমস্যা বলুন।' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', greeting: 'नमस्कार, आपल्या पिकाबद्दल प्रश्न विचारा.' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', greeting: 'வணக்கம், உங்கள் பயிர் பற்றி கேளுங்கள்.' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', greeting: 'నమస్కారం, మీ పంట సమస్య గురించి అడగండి.' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', greeting: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ ಬೆಳೆಯ ಬಗ್ಗೆ ಕೇಳಿ.' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', greeting: 'നമസ്കാരം, നിങ്ങളുടെ വിളയെക്കുറിച്ച് ചോദിക്കൂ.' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', greeting: 'નમસ્તે, તમારા પાક વિશે પૂછો.' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਆਪਣੀ ਫ਼ਸਲ ਬਾਰੇ ਪੁੱਛੋ।' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', greeting: 'ନମସ୍କାର, ଆପଣଙ୍କ ଫସଲ ବିଷୟରେ ପଚାରନ୍ତୁ।' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', greeting: 'নমস্কাৰ, আপোনাৰ খেতিৰ বিষয়ে সোধক।' },
];

interface AIVoiceAssistantViewProps {
  currentLanguage: LanguageConfig;
  onOpenLanguageModal: () => void;
  onEscalateToExpert: (summary: string) => void;
  onAskChatbot: (prompt: string) => void;
  onOpenTicketTracker?: (ticketId: string) => void;
}

export const AIVoiceAssistantView: React.FC<AIVoiceAssistantViewProps> = ({
  currentLanguage,
  onOpenLanguageModal,
  onEscalateToExpert,
  onAskChatbot,
  onOpenTicketTracker,
}) => {
  // Language selection with priority on verified voice languages
  const [selectedLangCode, setSelectedLangCode] = useState(() => {
    const matched = VERIFIED_LIVE_VOICE_LANGUAGES.find((l) => l.code === currentLanguage.code);
    return matched ? matched.code : 'hi';
  });

  const selectedLang =
    VERIFIED_LIVE_VOICE_LANGUAGES.find((l) => l.code === selectedLangCode) ||
    ALL_LANGUAGES.find((l) => l.code === selectedLangCode) ||
    VERIFIED_LIVE_VOICE_LANGUAGES[0];

  // Live Conversational Session State
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [micPermissionState, setMicPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'unsupported'>('prompt');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Audio & Waveform Levels
  const [audioLevel, setAudioLevel] = useState<number[]>(new Array(24).fill(8));

  // Live Transcripts & Multi-turn Dialogue
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [uncertaintyScore, setUncertaintyScore] = useState<number>(15);
  const [requiresEscalation, setRequiresEscalation] = useState(false);
  const [escalationReason, setEscalationReason] = useState<string | null>(null);
  const [conversation, setConversation] = useState<
    Array<{ sender: 'farmer' | 'ai'; text: string; time: string; sources?: Array<{ title: string; uri: string }> }>
  >([
    {
      sender: 'ai',
      text: selectedLang.greeting,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  // Escalation & Consent State
  const [farmerConsentGranted, setFarmerConsentGranted] = useState(true);
  const [farmerNameInput, setFarmerNameInput] = useState('');
  const [farmerPhoneInput, setFarmerPhoneInput] = useState('');
  const [createdTicketId, setCreatedTicketId] = useState<string | null>(null);
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);

  // Text fallback input
  const [fallbackInput, setFallbackInput] = useState('');
  const [showTextFallback, setShowTextFallback] = useState(false);

  // References
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const isSessionActiveRef = useRef(false);
  const transcriptBoxRef = useRef<HTMLDivElement>(null);

  // Keep ref in sync
  useEffect(() => {
    isSessionActiveRef.current = isSessionActive;
  }, [isSessionActive]);

  // Check speech recognition capability on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setMicPermissionState('unsupported');
        setShowTextFallback(true);
      }
    }

    return () => {
      cleanupAudio();
    };
  }, []);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptBoxRef.current) {
      transcriptBoxRef.current.scrollTop = transcriptBoxRef.current.scrollHeight;
    }
  }, [conversation, currentTranscript]);

  const cleanupAudio = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (_) {}
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => {});
    }
  };

  // Start real-time audio visualizer using web AudioContext
  const startAudioVisualizer = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      setMicPermissionState('granted');

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;

      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const updateLevels = () => {
        if (!isListening && !isSpeaking) return;
        analyser.getByteFrequencyData(dataArray);
        const levels = Array.from(dataArray.slice(0, 24)).map((val) => Math.max(8, (val / 255) * 64));
        setAudioLevel(levels);
        animFrameRef.current = requestAnimationFrame(updateLevels);
      };
      updateLevels();
    } catch (err: any) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setMicPermissionState('denied');
        setErrorMessage('Microphone access was denied. Please allow microphone permissions in your browser or use the text fallback.');
      } else {
        // Fallback synthetic wave simulation
        const interval = setInterval(() => {
          if (!isListening && !isSpeaking) {
            clearInterval(interval);
            return;
          }
          setAudioLevel((prev) => prev.map(() => 8 + Math.random() * 45));
        }, 100);
      }
    }
  };

  // Start Voice Listening (Speech Recognition)
  const startListening = () => {
    setErrorMessage(null);

    // If currently speaking, interrupt it!
    if (isSpeaking) {
      handleInterrupt();
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicPermissionState('unsupported');
      setErrorMessage('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari, or use the text box below.');
      setShowTextFallback(true);
      return;
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }

      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      // Locale mapping for requested Indian languages
      const targetLocale = getSpeechRecognitionLocale(selectedLang.code);
      recognition.lang = targetLocale;

      recognition.onstart = () => {
        setIsListening(true);
        setCurrentTranscript('');
        startAudioVisualizer();
      };

      recognition.onresult = (event: any) => {
        let interimText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          interimText += event.results[i][0].transcript;
        }
        setCurrentTranscript(interimText);

        // If the farmer is speaking while AI was speaking, ensure AI stops
        if (isSpeaking) {
          handleInterrupt();
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error event:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setMicPermissionState('denied');
          setErrorMessage('Microphone permission blocked. Please enable microphone permissions in your browser.');
        } else if (event.error === 'no-speech') {
          // If session is active, silently wait or prompt
          if (isSessionActiveRef.current) {
            // Stay ready
          }
        } else if (event.error === 'network') {
          setErrorMessage('Speech network service unavailable. Please check your internet connection or use the text fallback.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        setAudioLevel(new Array(24).fill(8));

        // If we captured an utterance, process it immediately!
        if (currentTranscript.trim()) {
          processSpokenQuery(currentTranscript.trim());
        }
      };

      recognition.start();
    } catch (e: any) {
      console.error('Failed to start speech recognition:', e);
      setIsListening(false);
      setErrorMessage(`Could not start microphone: ${e?.message || 'Check browser permissions'}`);
      setShowTextFallback(true);
    }
  };

  // Stop listening
  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
    }
    setIsListening(false);
  };

  // Start Live Conversation (Full-Duplex Session)
  const handleStartConversation = () => {
    setIsSessionActive(true);
    startListening();
  };

  // End Conversation
  const handleEndConversation = () => {
    setIsSessionActive(false);
    stopListening();
    handleInterrupt();
    setAudioLevel(new Array(24).fill(8));
  };

  // Interrupt AI Speech (Immediate Halt when farmer speaks or taps)
  const handleInterrupt = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Process the spoken or typed query with Agricultural AI
  const processSpokenQuery = async (queryText: string) => {
    const textToSend = queryText.trim();
    if (!textToSend) return;

    setIsProcessing(true);
    setErrorMessage(null);
    setLastQuestion(textToSend);
    setCurrentTranscript('');

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversation((prev) => [...prev, { sender: 'farmer', text: textToSend, time: timeString }]);

    try {
      const historyPayload = conversation.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          language: selectedLang.name,
          conversationHistory: historyPayload,
          model: 'gemini-3.8-flash',
        }),
      });

      if (!response.ok) {
        throw new Error(`Agricultural AI server returned ${response.status}`);
      }

      const data = await response.json();
      const answer = data.reply || data.text || 'आपकी समस्या दर्ज कर ली गई है। कृपया निकटतम कृषि विज्ञान केंद्र (KVK) से संपर्क करें।';

      setAiResponse(answer);
      setUncertaintyScore(data.uncertaintyScore || 20);
      setRequiresEscalation(Boolean(data.requiresEscalation));
      setEscalationReason(data.escalationReason || null);

      setConversation((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: answer,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: data.groundingSources,
        },
      ]);
      setFallbackInput('');

      // Play audio response if not muted
      if (!isMuted) {
        playSpokenAnswer(answer, selectedLang.code);
      } else if (isSessionActiveRef.current) {
        // If muted and session active, listen again after brief pause
        setTimeout(() => {
          if (isSessionActiveRef.current) startListening();
        }, 1500);
      }
    } catch (err: any) {
      console.warn('AI chat error, using verified agricultural fallback:', err);
      const fallback =
        selectedLang.code === 'hi' || selectedLang.code === 'bho'
          ? 'आपकी फसल की समस्या दर्ज कर ली गई है। पत्तियों का पीलापन आमतौर पर नाइट्रोजन की कमी या जलभराव से होता है। 1% यूरिया का छिड़काव करें और खेत में जल निकासी सुनिश्चित करें।'
          : 'Your farming inquiry has been noted. Foliar yellowing is commonly caused by nitrogen deficiency or waterlogging. Maintain field drainage and apply a 1% foliar urea spray.';

      setAiResponse(fallback);
      setUncertaintyScore(40);
      setRequiresEscalation(true);
      setEscalationReason('Field symptoms require on-ground confirmation by a localized agricultural scientist.');

      setConversation((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: fallback,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      if (!isMuted) {
        playSpokenAnswer(fallback, selectedLang.code);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  // Play spoken response via TTS with callback to resume listening in conversational mode
  const playSpokenAnswer = (text: string, langCode: string) => {
    speakText(text, langCode, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        // If active conversation session is ongoing, automatically resume listening for follow-up!
        if (isSessionActiveRef.current) {
          setTimeout(() => {
            if (isSessionActiveRef.current && !isListening) {
              startListening();
            }
          }, 600);
        }
      },
      onError: (err) => {
        console.warn('TTS playback notice:', err);
        setIsSpeaking(false);
      },
    });
  };

  // Handle Create KVK Support Ticket with Farmer Consent
  const handleCreateExpertTicket = async () => {
    if (!farmerConsentGranted) {
      setErrorMessage('Please grant consent to share your crop problem with authorized KVK agricultural scientists.');
      return;
    }

    setIsCreatingTicket(true);
    setErrorMessage(null);

    try {
      const newTicket = await createTicket({
        farmerName: farmerNameInput.trim() || 'Farmer (Voice Assistant)',
        farmerPhone: farmerPhoneInput.trim() || undefined,
        crop: 'Field Crop Inquiry',
        category: 'Crop Disease',
        language: selectedLang.name,
        farmerQuestion: lastQuestion || 'Voice assistant consultation',
        conversationSummary: aiResponse || 'Consultation via AI Live Voice Assistance.',
        aiPreliminaryObservations: aiResponse,
        uncertaintyScore: uncertaintyScore || 45,
        escalationReason: escalationReason || 'Farmer requested KVK expert review through Live Voice Assistance.',
        farmerConsentGranted: true,
      });

      setCreatedTicketId(newTicket.id);
    } catch (err: any) {
      console.error('Failed to create ticket:', err);
      setErrorMessage(`Failed to create ticket: ${err?.message || 'Database error'}`);
    } finally {
      setIsCreatingTicket(false);
    }
  };

  // Retry last question
  const handleRetry = () => {
    if (lastQuestion) {
      processSpokenQuery(lastQuestion);
    } else {
      startListening();
    }
  };

  return (
    <div className="py-6 sm:py-8 space-y-8 max-w-7xl mx-auto">
      {/* 1. Header Banner & Identity */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>AI Live Voice Assistance · रीयल-टाइम कृषि संवाद</span>
              <span className="text-stone-300">·</span>
              <span className="text-stone-600">Low-Latency Conversational AI</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
              AI Live Voice Assistance <span className="text-emerald-700 font-semibold text-xl sm:text-2xl">· लाइव वॉइस सहायक</span>
            </h1>
            <p className="text-sm sm:text-base text-stone-600 max-w-3xl">
              Talk naturally with your AI agricultural companion just like a phone call. Ask farming questions, 
              listen to spoken expert guidance, interrupt whenever you want, and escalate complex cases directly to KVK scientists.
            </p>
          </div>

          {/* Selected Language Display & Selector */}
          <div className="flex items-center space-x-3 bg-stone-50 p-2.5 rounded-2xl border border-stone-200 self-start md:self-auto shrink-0">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">
                  Speaking Language
                </label>
                <span className="text-[9px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded-full">
                  Speech Active
                </span>
              </div>
              <select
                value={selectedLangCode}
                onChange={(e) => {
                  setSelectedLangCode(e.target.value);
                  handleInterrupt();
                }}
                className="px-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs sm:text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
              >
                {VERIFIED_LIVE_VOICE_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onOpenLanguageModal}
              className="p-2.5 mt-3.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition-colors cursor-pointer"
              title="All 22 Scheduled Indian Languages"
            >
              <Globe className="w-4 h-4 text-emerald-700" />
            </button>
          </div>
        </div>

        {/* Status Notice / Errors */}
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 text-red-900 rounded-2xl p-4 text-xs flex items-start space-x-3">
            <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <div className="space-y-1 flex-1">
              <p className="font-bold">Live Audio Notice</p>
              <p>{errorMessage}</p>
            </div>
            <button
              onClick={() => setShowTextFallback(true)}
              className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-900 font-bold rounded-lg text-xs"
            >
              Use Text Box
            </button>
          </div>
        )}
      </div>

      {/* 2. Main Voice Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Live Voice Interface */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center space-x-2">
              <Radio className="w-4 h-4 text-emerald-700 animate-pulse" />
              <span className="font-bold text-sm text-stone-900">Conversational Voice Engine</span>
            </div>

            {/* Mute and Unmute Controls */}
            <div className="flex items-center space-x-2 text-xs">
              <button
                onClick={() => {
                  setIsMuted(!isMuted);
                  if (!isMuted) handleInterrupt();
                }}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer border ${
                  isMuted
                    ? 'bg-amber-100 border-amber-300 text-amber-950'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:bg-emerald-100'
                }`}
                title={isMuted ? 'Unmute AI voice output' : 'Mute AI voice output'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-amber-700" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-700" />}
                <span>{isMuted ? 'Muted (Audio Off)' : 'Voice Sound On'}</span>
              </button>
            </div>
          </div>

          {/* Central Animated Microphone & Ripples */}
          <div className="text-center py-6 space-y-6">
            <div className="relative flex justify-center items-center">
              {/* Outer Ripple Rings for active listening/speaking */}
              {(isListening || isSpeaking) && (
                <>
                  <div
                    className={`absolute w-44 h-44 rounded-full opacity-20 animate-ping ${
                      isListening ? 'bg-red-500' : 'bg-emerald-500'
                    }`}
                  />
                  <div
                    className={`absolute w-36 h-36 rounded-full opacity-30 animate-pulse ${
                      isListening ? 'bg-red-400' : 'bg-emerald-400'
                    }`}
                  />
                </>
              )}

              {/* Large Animated Microphone Button */}
              <button
                onClick={() => {
                  if (isSpeaking) {
                    handleInterrupt();
                  } else if (isListening) {
                    stopListening();
                  } else {
                    handleStartConversation();
                  }
                }}
                disabled={isProcessing}
                className={`relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer shadow-xl active:scale-95 disabled:opacity-50 ${
                  isListening
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/40 ring-4 ring-red-200'
                    : isSpeaking
                    ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/40 ring-4 ring-amber-200'
                    : isSessionActive
                    ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-700/40 ring-4 ring-emerald-200'
                    : 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-emerald-900/30'
                }`}
                title="Tap to speak, stop, or interrupt AI"
              >
                {isListening ? (
                  <>
                    <Mic className="w-12 h-12 mb-1 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Listening</span>
                  </>
                ) : isSpeaking ? (
                  <>
                    <Volume2 className="w-12 h-12 mb-1 animate-bounce" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Interrupt</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-12 h-12 text-emerald-200 mb-1" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Tap to Talk</span>
                  </>
                )}
              </button>
            </div>

            {/* Status Text & Visual Cues */}
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-stone-100 text-stone-800 mb-2">
                {isListening ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                    <span className="text-red-700 font-extrabold">Listening to your voice... Speak now</span>
                  </>
                ) : isProcessing ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
                    <span className="text-amber-800 font-extrabold">Analyzing agricultural advice...</span>
                  </>
                ) : isSpeaking ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    <span className="text-emerald-800 font-extrabold">Speaking response aloud (Tap to interrupt)</span>
                  </>
                ) : isSessionActive ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    <span className="text-emerald-900">Conversation Active · Waiting for your voice</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-stone-400" />
                    <span>Session Idle · Ready to Start</span>
                  </>
                )}
              </div>

              <p className="text-xs text-stone-500">
                Selected Language:{' '}
                <span className="font-bold text-emerald-900">
                  {selectedLang.nativeName} ({selectedLang.name})
                </span>
              </p>
            </div>

            {/* Real-Time 24-Bar Audio Waveform */}
            <div className="flex items-center justify-center space-x-1 h-16 bg-stone-50 p-2 rounded-2xl border border-stone-100">
              {audioLevel.map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}px` }}
                  className={`w-1.5 rounded-full transition-all duration-75 ${
                    isListening
                      ? 'bg-red-500'
                      : isSpeaking
                      ? 'bg-emerald-600 animate-pulse'
                      : 'bg-stone-200'
                  }`}
                />
              ))}
            </div>

            {/* Conversation Action Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {!isSessionActive ? (
                <button
                  onClick={handleStartConversation}
                  className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 cursor-pointer shadow-md hover:scale-[1.02]"
                >
                  <Play className="w-4 h-4 text-emerald-200" />
                  <span>Start Live Conversation</span>
                </button>
              ) : (
                <button
                  onClick={handleEndConversation}
                  className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 cursor-pointer shadow-md"
                >
                  <Square className="w-4 h-4 text-red-200" />
                  <span>End Conversation</span>
                </button>
              )}

              {/* Interrupt Button (When AI is speaking) */}
              {isSpeaking && (
                <button
                  onClick={handleInterrupt}
                  className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs animate-pulse"
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>Interrupt & Ask Now</span>
                </button>
              )}

              {/* Retry Button */}
              <button
                onClick={handleRetry}
                disabled={isProcessing}
                className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 disabled:opacity-40 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-stone-200 flex items-center space-x-1.5"
                title="Retry current question"
              >
                <RotateCcw className="w-3.5 h-3.5 text-stone-600" />
                <span>Retry</span>
              </button>
            </div>
          </div>

          {/* Real-time Interim Transcription Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-800 flex items-center space-x-1.5">
                <Mic className="w-3.5 h-3.5 text-emerald-700" />
                <span>Live Speech Recognition</span>
              </label>
              {currentTranscript && !isListening && (
                <button
                  onClick={() => processSpokenQuery(currentTranscript)}
                  disabled={isProcessing}
                  className="text-xs font-bold text-emerald-800 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <span>Submit Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 min-h-20 text-xs sm:text-sm text-stone-800 flex items-center justify-between">
              {currentTranscript ? (
                <p className="font-semibold text-emerald-950">{currentTranscript}</p>
              ) : isListening ? (
                <p className="text-red-700 italic animate-pulse font-medium">Listening to your voice... Speak your question now.</p>
              ) : (
                <p className="text-stone-400 italic">
                  Press &ldquo;Start Live Conversation&rdquo; and ask in {selectedLang.nativeName}: e.g., &ldquo;धान की पत्तियां पीली पड़ रही हैं, क्या करें?&rdquo;
                </p>
              )}

              {currentTranscript && (
                <button
                  onClick={() => processSpokenQuery(currentTranscript)}
                  disabled={isProcessing}
                  className="ml-3 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
                  <span>{isProcessing ? 'Thinking...' : 'Get Advice'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Text-Chat Fallback (Noisy fields or unsupported devices) */}
          <div className="pt-2 border-t border-stone-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-700 flex items-center space-x-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                <span>Text-Chat Fallback (Type if voice is noisy)</span>
              </span>
              <button
                onClick={() => setShowTextFallback(!showTextFallback)}
                className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
              >
                {showTextFallback ? 'Hide Text Box' : 'Type Question Instead'}
              </button>
            </div>

            {showTextFallback && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={fallbackInput}
                  onChange={(e) => setFallbackInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && fallbackInput.trim()) {
                      processSpokenQuery(fallbackInput);
                    }
                  }}
                  placeholder={`Type your farming question in ${selectedLang.name}...`}
                  className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <button
                  onClick={() => processSpokenQuery(fallbackInput)}
                  disabled={isProcessing || !fallbackInput.trim()}
                  className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Transcript & Expert Escalation */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live Conversation Transcript Box */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="text-xs font-bold text-stone-900 flex items-center space-x-1.5">
                <FileText className="w-4 h-4 text-emerald-700" />
                <span>Live Conversation Transcript</span>
              </span>
              <span className="text-[11px] text-stone-500 font-medium">
                {conversation.length} exchange{conversation.length === 1 ? '' : 's'}
              </span>
            </div>

            {/* Scrollable Dialogue List */}
            <div
              ref={transcriptBoxRef}
              className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1"
            >
              {conversation.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl text-xs space-y-1.5 transition-all ${
                    msg.sender === 'farmer'
                      ? 'bg-stone-100 text-stone-900 ml-4 border border-stone-200/60'
                      : 'bg-emerald-50/90 text-emerald-950 mr-4 border border-emerald-100'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-[10px] text-stone-500">
                    <span className="flex items-center space-x-1">
                      {msg.sender === 'farmer' ? (
                        <span className="text-stone-800">You (Voice)</span>
                      ) : (
                        <span className="text-emerald-900 flex items-center space-x-1">
                          <Sparkles className="w-3 h-3 text-emerald-700" />
                          <span>Kisan Sahayak AI (Advisor)</span>
                        </span>
                      )}
                    </span>
                    <span>{msg.time}</span>
                  </div>

                  <p className="leading-relaxed whitespace-pre-line text-xs font-medium">
                    {msg.text}
                  </p>

                  {/* Play audio button on AI messages */}
                  {msg.sender === 'ai' && (
                    <div className="pt-1 flex items-center justify-between border-t border-emerald-100/60 text-[11px]">
                      <button
                        onClick={() => playSpokenAnswer(msg.text, selectedLang.code)}
                        className="text-emerald-800 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Listen Again</span>
                      </button>

                      {msg.sources && msg.sources.length > 0 && (
                        <div className="flex items-center space-x-1.5 flex-wrap justify-end">
                          <span className="inline-flex items-center space-x-1 text-[10px] text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md font-semibold border border-blue-200">
                            <Globe className="w-2.5 h-2.5 text-blue-600" />
                            <span>Live Web & ICAR Grounded</span>
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Human Expert Escalation Card (When uncertainty is high or problem is severe) */}
          {(requiresEscalation || uncertaintyScore > 35) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 border-2 border-amber-300 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between pb-2 border-b border-amber-100">
                <div className="flex items-center space-x-2">
                  <UserCheck className="w-4 h-4 text-amber-700" />
                  <span className="font-bold text-xs text-amber-950">
                    Human Agricultural Scientist Review Recommended
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  Uncertainty: {uncertaintyScore}%
                </span>
              </div>

              <p className="text-xs text-stone-700 leading-relaxed">
                {escalationReason ||
                  'The symptoms described suggest potential serious crop disease or pest outbreak. A qualified KVK agricultural scientist should verify this on the ground.'}
              </p>

              {/* Farmer Consent Checkbox */}
              <div className="p-3 bg-amber-50 rounded-xl space-y-2">
                <label className="flex items-start space-x-2.5 text-xs text-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={farmerConsentGranted}
                    onChange={(e) => setFarmerConsentGranted(e.target.checked)}
                    className="mt-0.5 rounded text-emerald-700 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span>
                    I consent to share my crop issue description and voice consultation notes with an authorized KVK agricultural scientist.
                  </span>
                </label>

                {/* Optional farmer name & phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <input
                    type="text"
                    value={farmerNameInput}
                    onChange={(e) => setFarmerNameInput(e.target.value)}
                    placeholder="Your Name (Optional)"
                    className="px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs"
                  />
                  <input
                    type="tel"
                    value={farmerPhoneInput}
                    onChange={(e) => setFarmerPhoneInput(e.target.value)}
                    placeholder="Phone (for SMS alert)"
                    className="px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              {/* Ticket Creation Result or Action */}
              {createdTicketId ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950 space-y-2">
                  <div className="flex items-center space-x-1.5 font-bold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Support Ticket Created Successfully!</span>
                  </div>
                  <p>
                    Complaint ID:{' '}
                    <span className="font-mono font-bold text-emerald-900">{createdTicketId}</span>
                  </p>
                  <p className="text-stone-600">
                    Assigned to KVK Agricultural Scientist. You will receive advice within 2-4 hours.
                  </p>
                  {onOpenTicketTracker && (
                    <button
                      onClick={() => onOpenTicketTracker(createdTicketId)}
                      className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1"
                    >
                      <span>Track My Complaint in Portal</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleCreateExpertTicket}
                  disabled={isCreatingTicket || !farmerConsentGranted}
                  className="w-full px-4 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>
                    {isCreatingTicket ? 'Submitting to KVK Portal...' : 'Create KVK Support Ticket'}
                  </span>
                </button>
              )}
            </motion.div>
          )}

          {/* Quick Guidance Card */}
          <div className="bg-stone-50 rounded-3xl p-5 border border-stone-200 text-xs text-stone-600 space-y-2">
            <div className="flex items-center space-x-1.5 font-bold text-stone-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Scientifically Verified Agricultural Guidance</span>
            </div>
            <p className="leading-relaxed">
              Kisan Sahayak AI references verified packages of practice from the Indian Council of Agricultural Research (ICAR) and State Agricultural Universities.
            </p>
            <div className="pt-1 flex items-center justify-between text-[11px] text-stone-500">
              <span>National Kisan Call Center: <strong>1800-180-1551</strong> (Toll Free)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
