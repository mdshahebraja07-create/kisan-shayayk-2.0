import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  Mic,
  MicOff,
  Image as ImageIcon,
  Volume2,
  VolumeX,
  UserCheck,
  AlertTriangle,
  ExternalLink,
  Loader2,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Info,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Camera,
  Activity,
  CloudRain
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { ChatMessage, CropAnalysisResult } from '../types/chat';
import { APP_IMAGES } from '../config/assets';
import { CropDiagnosticScanner } from './CropDiagnosticScanner';
import { getOfflineAdvisoryForQuery } from '../utils/offlineStorage';
import { AnimatedArrow } from './common/AnimatedArrow';

interface FarmerChatProps {
  currentLanguage: LanguageConfig;
  onOpenCropModal: () => void;
  onOpenEscalationModal: (initialSummary?: string, imageBase64?: string) => void;
  onOpenTicketTracker: (ticketId: string) => void;
  externalSeedQuery?: string | null;
  onClearExternalSeedQuery?: () => void;
  onOpenLiveVoice?: () => void;
  onOpenRealisticVisualizer?: () => void;
  onOpen3DPlant?: () => void;
  onOpenBioScience?: () => void;
  onOpenWeather?: () => void;
}

export const FarmerChat: React.FC<FarmerChatProps> = ({
  currentLanguage,
  onOpenCropModal,
  onOpenEscalationModal,
  onOpenTicketTracker,
  externalSeedQuery,
  onClearExternalSeedQuery,
  onOpenLiveVoice,
  onOpenRealisticVisualizer,
  onOpen3DPlant,
  onOpenBioScience,
  onOpenWeather,
}) => {
  const [selectedModel, setSelectedModel] = useState<'gemini-3.8-flash' | 'gemini-4-argon' | 'gemini-3.1-flash-lite'>('gemini-3.8-flash');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Namaste! Welcome to Kisan Sahayak AI.\n\n${currentLanguage.greeting}\n\nTell us about your farming problem in your preferred language. You can type, speak with your microphone, or upload a photo of your affected plant.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: currentLanguage.name,
      suggestedFollowUps: [
        'Why are my crop leaves turning yellow?',
        'How to manage pests safely?',
        'What government schemes can I apply for?'
      ]
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [showHeroBanner, setShowHeroBanner] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<any>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle external seed query (e.g. from Schemes or Demo Guide)
  useEffect(() => {
    if (externalSeedQuery) {
      handleSendMessage(externalSeedQuery);
      if (onClearExternalSeedQuery) onClearExternalSeedQuery();
    }
  }, [externalSeedQuery]);

  // Send Message function
  const handleSendMessage = async (textToSend?: string, attachedImage?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text && !attachedImage) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'farmer',
      text: text || 'Please inspect this crop photograph.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: currentLanguage.name,
      imageUrl: attachedImage,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const historyPayload = messages.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      // Check offline status first
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        const offlineMatch = getOfflineAdvisoryForQuery(text, currentLanguage.name);
        const offlineMsg: ChatMessage = {
          id: `asst-offline-${Date.now()}`,
          sender: 'assistant',
          text: `📡 **[OFFLINE CACHED ADVISORY - ICAR PROTOCOL]**

**${offlineMatch?.title || 'Agricultural Field Guidance'}**

${offlineMatch?.summary || ''}

**Immediate Field Action Steps:**
${offlineMatch?.immediateSteps.map((s) => `${s}`).join('\n') || ''}

**Safe Interventions & Bio-Control:**
${offlineMatch?.safeInterventions.map((si) => `• ${si}`).join('\n') || ''}

*${offlineMatch?.icarGuideline || 'Advisory cached for offline farming use.'}*

ℹ️ *Note: Your device is offline in the field. You can call Kisan Call Center (1800-180-1551 Toll Free) or tap 'Talk to Expert' to stage an offline ticket.*`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          language: currentLanguage.name,
          groundingSources: [
            {
              title: 'ICAR / KVK Offline Knowledge Base',
              uri: 'offline-cache://icar.org.in/advisories',
            },
          ],
          suggestedFollowUps: [
            'How to prepare neem biopesticide?',
            'Scientific fertilizer dosage per acre',
            'Emergency Kisan Call Center (1800-180-1551)'
          ],
        };

        setMessages((prev) => [...prev, offlineMsg]);
        setIsLoading(false);
        return;
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language: currentLanguage.name,
          conversationHistory: historyPayload,
          model: selectedModel,
        }),
      });

      if (!response.ok) {
        throw new Error('Chat service error');
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: currentLanguage.name,
        uncertaintyScore: data.uncertaintyScore,
        requiresEscalation: data.requiresEscalation,
        escalationReason: data.escalationReason,
        groundingSources: data.groundingSources,
        suggestedFollowUps: data.suggestedFollowUps,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.warn('Network unavailable, falling back to offline advisory:', err);
      const offlineMatch = getOfflineAdvisoryForQuery(text, currentLanguage.name);
      const fallbackMsg: ChatMessage = {
        id: `asst-offline-${Date.now()}`,
        sender: 'assistant',
        text: `📡 **[OFFLINE CACHED ADVISORY - ICAR PROTOCOL]**

**${offlineMatch?.title || 'Agricultural Field Guidance'}**

${offlineMatch?.summary || ''}

**Immediate Field Action Steps:**
${offlineMatch?.immediateSteps.map((s) => `${s}`).join('\n') || ''}

**Safe Interventions & Bio-Control:**
${offlineMatch?.safeInterventions.map((si) => `• ${si}`).join('\n') || ''}

*${offlineMatch?.icarGuideline || 'Guideline cached for offline use.'}*

ℹ️ *Network unavailable. Call toll-free 1800-180-1551 or use 'Talk to Expert' to stage an offline ticket.*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: currentLanguage.name,
        groundingSources: [
          {
            title: 'ICAR / KVK Offline Database',
            uri: 'offline-cache://icar.gov.in',
          },
        ],
        suggestedFollowUps: [
          'How to prepare neem biopesticide?',
          'Scientific fertilizer dosage per acre',
          'Emergency Kisan Call Center (1800-180-1551)'
        ],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Voice Input: Microphone recording with gemini-3.5-transcribe
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setIsLoading(true);
          try {
            const res = await fetch('/api/transcribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                audioBase64: base64Audio,
                mimeType: 'audio/webm',
                languageHint: currentLanguage.name,
              }),
            });

            if (res.ok) {
              const data = await res.json();
              if (data.transcription) {
                setInputText(data.transcription);
                handleSendMessage(data.transcription);
              }
            }
          } catch (transcribeError) {
            console.error('Audio transcription error:', transcribeError);
          } finally {
            setIsLoading(false);
          }
        };
        reader.readAsDataURL(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error('Mic access error:', err);
      alert('Microphone access is needed to speak your farming question. Please grant mic permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerIntervalRef.current);
    }
  };

  // Text-To-Speech Playback (Gemini TTS / Web Speech API)
  const handlePlayAudio = async (msgId: string, text: string) => {
    if (playingAudioId === msgId) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setPlayingAudioId(null);
      return;
    }

    setPlayingAudioId(msgId);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          language: currentLanguage.name,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.audioBase64) {
          const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
          audio.onended = () => setPlayingAudioId(null);
          audio.onerror = () => fallbackToBrowserSpeech(text);
          audio.play();
          return;
        }
      }
    } catch (e) {
      console.warn('Gemini TTS failed, falling back to browser speech:', e);
    }

    fallbackToBrowserSpeech(text);
  };

  const fallbackToBrowserSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[*#_`]/g, '').slice(0, 400);
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = currentLanguage.code;
      utterance.rate = 0.95;
      utterance.onend = () => setPlayingAudioId(null);
      utterance.onerror = () => setPlayingAudioId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setPlayingAudioId(null);
    }
  };

  const quickQuestionsList = [
    { label: currentLanguage.quickQuestions.disease, icon: '🌱' },
    { label: currentLanguage.quickQuestions.yellowLeaves, icon: '🍂' },
    { label: currentLanguage.quickQuestions.fertilizer, icon: '🧪' },
    { label: currentLanguage.quickQuestions.pestControl, icon: '🐛' },
    { label: currentLanguage.quickQuestions.sowing, icon: '🌾' },
    { label: currentLanguage.quickQuestions.weather, icon: '🌦️' },
    { label: currentLanguage.quickQuestions.schemes, icon: '🏛️' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-4.75rem)] max-w-5xl mx-auto bg-stone-50 sm:bg-white sm:rounded-3xl sm:border sm:border-emerald-100 sm:shadow-lg sm:my-3 overflow-hidden">
      {/* Top Agricultural Context & Model Selector Bar */}
      <div className="px-4 py-2 bg-emerald-50/90 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-950 flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
          <span className="font-bold hidden sm:inline">
            All-India Multilingual Agricultural Assistant ({currentLanguage.nativeName})
          </span>
          <span className="font-bold sm:hidden">
            {currentLanguage.nativeName}
          </span>
          <span className="text-gray-400 hidden sm:inline">•</span>
          
          {/* Gemini Model Selector */}
          <div className="flex items-center space-x-1 bg-white/90 border border-emerald-200 rounded-lg p-0.5 shadow-2xs">
            <span className="text-[10px] text-gray-500 font-semibold px-1">Model:</span>
            <button
              onClick={() => setSelectedModel('gemini-3.8-flash')}
              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                selectedModel === 'gemini-3.8-flash'
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'text-gray-600 hover:text-emerald-900'
              }`}
              title="Gemini 3.8 Flash with Google Search Grounding for verified weather, schemes & prices"
            >
              3.8 Flash (Search)
            </button>
            <button
              onClick={() => setSelectedModel('gemini-4-argon')}
              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                selectedModel === 'gemini-4-argon'
                  ? 'bg-teal-700 text-white shadow-2xs'
                  : 'text-gray-600 hover:text-teal-900'
              }`}
              title="Gemini 4 Argon for complex plant pathology, biochemistry, and gene-level resistance analysis"
            >
              4 Argon (Pathology)
            </button>
            <button
              onClick={() => setSelectedModel('gemini-3.1-flash-lite')}
              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                selectedModel === 'gemini-3.1-flash-lite'
                  ? 'bg-stone-700 text-white shadow-2xs'
                  : 'text-gray-600 hover:text-stone-900'
              }`}
              title="Gemini 3.1 Flash Lite for low-latency triage"
            >
              3.1 Lite (Fast)
            </button>
          </div>
        </div>

        {/* Action Buttons: Live Voice & Talk to Expert */}
        <div className="flex items-center space-x-2">
          {onOpenLiveVoice && (
            <button
              onClick={onOpenLiveVoice}
              className="flex items-center space-x-1.5 px-3 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold transition-all shadow-xs cursor-pointer text-xs"
              title="Talk in real-time with Gemini 3.8 Live"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>Live Voice</span>
            </button>
          )}

          <button
            onClick={() => onOpenEscalationModal()}
            className="flex items-center space-x-1.5 px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold transition-all shadow-xs cursor-pointer text-xs"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Talk to Expert</span>
            <span className="sm:hidden">Expert</span>
          </button>
        </div>
      </div>

      {/* Realistic Animated Hero Banner */}
      <AnimatePresence>
        {showHeroBanner && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative overflow-hidden bg-gray-950 text-white border-b border-emerald-900/40"
          >
            {/* Background Image with Ken Burns Realistic Motion */}
            <div className="absolute inset-0 overflow-hidden opacity-45">
              <img
                src={APP_IMAGES.farmerHero}
                alt="Indian Farmer in Field"
                className="w-full h-full object-cover animate-kenburns scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/80 to-transparent" />
            </div>

            {/* Floating Organic Light Particles */}
            <div className="absolute top-4 left-1/4 w-2 h-2 rounded-full bg-yellow-200/60 blur-xs animate-pollen-1 pointer-events-none" />
            <div className="absolute top-10 right-1/3 w-3 h-3 rounded-full bg-emerald-300/40 blur-xs animate-pollen-2 pointer-events-none" />
            <div className="absolute bottom-6 left-1/2 w-2 h-2 rounded-full bg-yellow-100/50 blur-xs animate-pollen-3 pointer-events-none" />

            <div className="relative z-10 px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="max-w-xl space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-emerald-300" />
                    <span>Active: {selectedModel.toUpperCase()} & Grounding</span>
                  </span>
                  <span className="text-[11px] text-emerald-200/80">
                    22 Indian Languages
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                  {currentLanguage.greeting}
                </h2>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Speak in your dialect, inspect realistic disease progression animations, or connect with certified KVK agricultural scientists.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                {onOpenWeather && (
                  <button
                    onClick={onOpenWeather}
                    className="px-3 py-1.5 bg-sky-950/80 hover:bg-sky-900 text-sky-300 border border-sky-400/40 rounded-xl text-xs font-bold transition-all shadow-md flex items-center space-x-1.5"
                    title="Open Agricultural Climate Radar & Heatwave/Rain Alerts"
                  >
                    <CloudRain className="w-4 h-4 text-sky-400" />
                    <span>Agri Weather</span>
                  </button>
                )}

                {onOpenRealisticVisualizer && (
                  <button
                    onClick={onOpenRealisticVisualizer}
                    className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-400/40 rounded-xl text-xs font-bold transition-all shadow-md flex items-center space-x-1.5"
                    title="View Realistic Picture Animations & 12-Day Disease Progression"
                  >
                    <Activity className="w-4 h-4 text-amber-400" />
                    <span>Realistic Visuals</span>
                  </button>
                )}

                <button
                  onClick={onOpenCropModal}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center space-x-1.5"
                >
                  <Camera className="w-4 h-4" />
                  <span>Scan Crop</span>
                </button>
                <button
                  onClick={() => setShowHeroBanner(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
                  title="Minimize Banner"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        {messages.map((msg) => {
          const isUser = msg.sender === 'farmer';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="text-center my-3">
                <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                  {msg.text}
                </span>
              </div>
            );
          }

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
            >
              <div className="flex items-center space-x-2 text-[11px] text-gray-500 px-1">
                <span className="font-bold text-gray-700">
                  {isUser ? 'You (Farmer)' : 'Kisan Sahayak AI'}
                </span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Message Bubble */}
              <div
                className={`relative max-w-[90%] sm:max-w-[82%] rounded-3xl p-4 sm:p-5 text-sm leading-relaxed shadow-xs ${
                  isUser
                    ? 'bg-emerald-700 text-white rounded-br-xs'
                    : 'bg-white border border-gray-200 text-gray-900 rounded-bl-xs'
                }`}
              >
                {/* Uploaded Image Preview if attached */}
                {msg.imageUrl && (
                  <div className="mb-3 rounded-2xl overflow-hidden border border-white/20 bg-black max-h-60 flex items-center justify-center">
                    <img
                      src={msg.imageUrl}
                      alt="Crop specimen"
                      className="max-h-60 w-auto object-contain"
                    />
                  </div>
                )}

                {/* Formatted Text */}
                <div className="whitespace-pre-line font-normal space-y-2">
                  {msg.text}
                </div>

                {/* Audio Playback button with Animated Equalizer for Assistant messages */}
                {!isUser && (
                  <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => handlePlayAudio(msg.id, msg.text)}
                      className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors"
                      title="Listen to response (TTS)"
                    >
                      {playingAudioId === msg.id ? (
                        <>
                          {/* Animated Voice Equalizer Bars */}
                          <div className="flex items-end space-x-0.5 h-4">
                            <span className="w-1 bg-emerald-600 rounded-full animate-wave-1" />
                            <span className="w-1 bg-emerald-600 rounded-full animate-wave-2" />
                            <span className="w-1 bg-emerald-600 rounded-full animate-wave-3" />
                            <span className="w-1 bg-emerald-600 rounded-full animate-wave-4" />
                          </div>
                          <span>Speaking... (Tap to stop)</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-emerald-700" />
                          <span>Listen (बोलकर सुनें)</span>
                        </>
                      )}
                    </button>

                    {msg.uncertaintyScore !== undefined && (
                      <span className="text-[10px] text-gray-400 font-medium font-mono">
                        AI Uncertainty: {msg.uncertaintyScore}%
                      </span>
                    )}
                  </div>
                )}

                {/* Grounding Sources (Google Search) */}
                {!isUser && msg.groundingSources && msg.groundingSources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-gray-100 space-y-1.5">
                    <div className="flex items-center space-x-1.5 text-[11px] font-bold text-gray-600">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                      <span>Verified Search Sources:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.groundingSources.map((source, i) => (
                        <a
                          key={i}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 text-[10px] font-medium border border-blue-200 transition-colors"
                        >
                          <span className="truncate max-w-[180px]">{source.title}</span>
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Intelligent Escalation Alert Box */}
                {!isUser && msg.requiresEscalation && (
                  <div className="mt-3 p-3.5 bg-amber-50 border border-amber-300 rounded-2xl space-y-2">
                    <div className="flex items-start space-x-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-amber-950 text-xs">
                          Agricultural Scientist Review Advised
                        </p>
                        <p className="text-[11px] text-amber-900 mt-0.5 leading-relaxed">
                          {msg.escalationReason ||
                            'High uncertainty or potential epidemic risk. Do not apply off-label chemicals without verified advice.'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenEscalationModal(msg.text, msg.imageUrl)}
                      className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 active:scale-98 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 shadow-2xs group cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Escalate to Human Agronomist (KVK)</span>
                      <AnimatedArrow direction="right" size="xs" className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </div>

              {/* Follow-up suggestions */}
              {!isUser && msg.suggestedFollowUps && (
                <div className="flex flex-wrap gap-1.5 pt-1 px-1 max-w-[85%]">
                  {msg.suggestedFollowUps.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      className="group px-3 py-1.5 rounded-full bg-gray-100 hover:bg-emerald-100 hover:text-emerald-900 active:scale-95 text-gray-700 text-xs transition-all border border-gray-200 text-left flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                    >
                      <span>{q}</span>
                      <AnimatedArrow direction="right" size="xs" className="opacity-40 group-hover:opacity-100 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}

        {isLoading && (
          <div className="flex items-start space-x-2 animate-pulse">
            <div className="p-4 bg-white border border-gray-200 rounded-3xl rounded-bl-xs text-xs text-gray-500 flex items-center space-x-2 shadow-xs">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Kisan Sahayak AI is consulting verified ICAR packages of practices...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions Row */}
      <div className="px-4 py-2 bg-emerald-50/50 border-t border-emerald-100 overflow-x-auto flex items-center space-x-2 scrollbar-none">
        <span className="text-[11px] font-bold text-emerald-900 shrink-0 flex items-center space-x-1">
          <span>Quick Topics:</span>
          <AnimatedArrow direction="right" size="xs" className="text-emerald-600" />
        </span>
        {quickQuestionsList.map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(item.label)}
            className="group px-3 py-1.5 bg-white hover:bg-emerald-100 text-gray-800 hover:text-emerald-900 active:scale-95 border border-emerald-200 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center space-x-1.5 shrink-0 shadow-2xs cursor-pointer hover:shadow-xs"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
            <AnimatedArrow direction="right" size="xs" className="opacity-40 group-hover:opacity-100 text-emerald-700 group-hover:translate-x-0.5 transition-all" />
          </button>
        ))}
      </div>

      {/* Voice Recording Active Equalizer Banner */}
      {isRecording && (
        <div className="px-4 py-2.5 bg-red-50 border-t border-red-200 flex items-center justify-between text-xs text-red-700">
          <div className="flex items-center space-x-3">
            <div className="flex items-end space-x-1 h-5">
              <span className="w-1.5 bg-red-600 rounded-full animate-wave-1" />
              <span className="w-1.5 bg-red-600 rounded-full animate-wave-2" />
              <span className="w-1.5 bg-red-600 rounded-full animate-wave-3" />
              <span className="w-1.5 bg-red-600 rounded-full animate-wave-4" />
            </div>
            <span className="font-bold">
              Recording your question in {currentLanguage.name} ({recordingSeconds}s)... Tap mic when finished.
            </span>
          </div>
          <button
            onClick={stopRecording}
            className="px-3 py-1 bg-red-600 active:scale-95 text-white rounded-xl font-bold hover:bg-red-700 transition-all cursor-pointer flex items-center space-x-1"
          >
            <span>Stop & Send</span>
            <AnimatedArrow direction="right" size="xs" />
          </button>
        </div>
      )}

      {/* Large Touch-Friendly Input Area */}
      <div className="p-3 sm:p-4 bg-white border-t border-gray-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          {/* Crop Image Upload Button */}
          <button
            type="button"
            onClick={onOpenCropModal}
            className="p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 active:scale-90 text-emerald-800 border border-emerald-200 transition-all shadow-2xs shrink-0 cursor-pointer"
            title="Upload affected crop photo for preliminary analysis"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          {/* Voice Microphone Input Button */}
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            className={`p-3 rounded-2xl transition-all shadow-2xs shrink-0 cursor-pointer active:scale-90 ${
              isRecording
                ? 'bg-red-600 text-white animate-bounce ring-4 ring-red-400/30'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}
            title="Tap to speak in your language"
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Ask in ${currentLanguage.nativeName} (${currentLanguage.name})... Type or tap mic.`}
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-sm font-medium shadow-2xs transition-all"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="group p-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-95 disabled:bg-gray-300 text-white transition-all shadow-md shadow-emerald-700/20 shrink-0 cursor-pointer disabled:cursor-not-allowed"
            title="Send query"
          >
            <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </form>

        <p className="text-[10px] text-gray-500 text-center mt-2">
          Kisan Sahayak AI provides preliminary guidance based on ICAR packages of practices. Consult certified KVK experts for emergency crop hazards.
        </p>
      </div>
    </div>
  );
};
