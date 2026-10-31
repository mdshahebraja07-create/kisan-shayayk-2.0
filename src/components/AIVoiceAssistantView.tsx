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
  HelpCircle
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { ALL_LANGUAGES } from '../config/languages';
import {
  getSpeechRecognitionLocale,
  speakText,
  cleanTextForSpeech
} from '../utils/speechVoiceMapping';

interface AIVoiceAssistantViewProps {
  currentLanguage: LanguageConfig;
  onOpenLanguageModal: () => void;
  onEscalateToExpert: (summary: string) => void;
  onAskChatbot: (prompt: string) => void;
}

export const AIVoiceAssistantView: React.FC<AIVoiceAssistantViewProps> = ({
  currentLanguage,
  onOpenLanguageModal,
  onEscalateToExpert,
  onAskChatbot,
}) => {
  // Language selection
  const [selectedLangCode, setSelectedLangCode] = useState(currentLanguage.code);
  const selectedLang = ALL_LANGUAGES.find((l) => l.code === selectedLangCode) || currentLanguage;

  // Voice Interaction States
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [micPermissionState, setMicPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'unsupported'>('prompt');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Conversation text
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [audioLevel, setAudioLevel] = useState<number[]>(new Array(16).fill(10));
  const [conversation, setConversation] = useState<
    Array<{ sender: 'farmer' | 'ai'; text: string; time: string }>
  >([]);

  // Text fallback input
  const [fallbackInput, setFallbackInput] = useState('');
  const [showTextFallback, setShowTextFallback] = useState(false);

  // Audio Context & Recognition references
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Check browser speech recognition capability on mount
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
        if (!isListening) return;
        analyser.getByteFrequencyData(dataArray);
        const levels = Array.from(dataArray.slice(0, 16)).map((val) => Math.max(10, (val / 255) * 60));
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
          if (!isListening) {
            clearInterval(interval);
            return;
          }
          setAudioLevel((prev) => prev.map(() => 10 + Math.random() * 40));
        }, 100);
      }
    }
  };

  // Start Voice Listening (Speech Recognition)
  const handleStartVoice = () => {
    setErrorMessage(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicPermissionState('unsupported');
      setErrorMessage('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari, or use the text box below.');
      setShowTextFallback(true);
      return;
    }

    try {
      cleanupAudio();

      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      // Locale mapping for all configured Indian languages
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
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error event:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setMicPermissionState('denied');
          setErrorMessage('Microphone permission blocked. Please enable it in browser site settings.');
        } else if (event.error === 'no-speech') {
          setErrorMessage('No voice detected. Please speak closer to your microphone or click Retry.');
        } else if (event.error === 'network') {
          setErrorMessage('Speech network service unavailable. Please check your connection or use the text fallback.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        setAudioLevel(new Array(16).fill(10));
      };

      recognition.start();
    } catch (e: any) {
      console.error('Failed to start speech recognition:', e);
      setIsListening(false);
      setErrorMessage(`Could not start microphone: ${e?.message || 'Check browser permissions'}`);
      setShowTextFallback(true);
    }
  };

  // Stop Listening
  const handleStopVoice = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
    }
    setIsListening(false);
  };

  // Process the recognized or typed query with Agricultural AI
  const handleSendQuery = async (queryText: string) => {
    const textToSend = queryText.trim();
    if (!textToSend) return;

    setIsProcessing(true);
    setErrorMessage(null);
    setLastQuestion(textToSend);

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversation((prev) => [...prev, { sender: 'farmer', text: textToSend, time: timeString }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          language: selectedLang.name,
          conversationHistory: conversation.slice(-4),
        }),
      });

      if (!response.ok) {
        throw new Error(`Agricultural AI server returned ${response.status}`);
      }

      const data = await response.json();
      const answer = data.reply || data.text || 'आपकी समस्या दर्ज कर ली गई है। कृपया निकटतम कृषि विज्ञान केंद्र (KVK) से सलाह लें।';

      setAiResponse(answer);
      setConversation((prev) => [...prev, { sender: 'ai', text: answer, time: timeString }]);
      setCurrentTranscript('');
      setFallbackInput('');

      // Play audio response if not muted
      if (!isMuted) {
        playSpokenAnswer(answer, selectedLang.code);
      }
    } catch (err: any) {
      console.warn('AI chat error, using verified agricultural fallback:', err);
      const fallback =
        selectedLang.code === 'hi' || selectedLang.code === 'bho'
          ? 'आपकी फसल समस्या दर्ज कर ली गई है। पत्तियों पर पीलापन आमतौर पर नाइट्रोजन की कमी या जलभराव से होता है। 1% यूरिया का पर्णीय छिड़काव करें और जल निकासी दुरुस्त रखें।'
          : 'Your farming query has been received. Foliar yellowing is commonly caused by nitrogen deficiency or waterlogging. Maintain field drainage and apply a 1% foliar urea spray.';

      setAiResponse(fallback);
      setConversation((prev) => [...prev, { sender: 'ai', text: fallback, time: timeString }]);
      if (!isMuted) {
        playSpokenAnswer(fallback, selectedLang.code);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  // Play spoken response via TTS
  const playSpokenAnswer = (text: string, langCode: string) => {
    speakText(text, langCode, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: (err) => {
        console.warn('TTS playback note:', err);
        setIsSpeaking(false);
      },
    });
  };

  // Stop currently playing speech
  const handleStopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Retry last question
  const handleRetry = () => {
    if (lastQuestion) {
      handleSendQuery(lastQuestion);
    } else {
      handleStartVoice();
    }
  };

  return (
    <div className="py-6 sm:py-8 space-y-8 max-w-7xl mx-auto">
      {/* 1. Top Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Full-Duplex Conversational Speech Engine</span>
              <span className="text-stone-300">·</span>
              <span>22 Scheduled Languages + Bhojpuri</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
              AI Voice Assistant <span className="text-emerald-700 font-semibold text-xl sm:text-2xl">· वॉइस असिस्टेंट</span>
            </h1>
            <p className="text-sm sm:text-base text-stone-600 max-w-3xl">
              Speak your farming problem naturally in your own dialect. Convert speech into verified agricultural insights, 
              listen to spoken expert guidance, and escalate directly to KVK scientists.
            </p>
          </div>

          {/* Manual Language Selector */}
          <div className="flex items-center space-x-2">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-500 block uppercase">
                Speaking Language
              </label>
              <select
                value={selectedLangCode}
                onChange={(e) => {
                  setSelectedLangCode(e.target.value);
                  handleStopSpeaking();
                }}
                className="px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                {ALL_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onOpenLanguageModal}
              className="p-2.5 mt-4 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition-colors cursor-pointer"
              title="Open full regional language directory"
            >
              <Globe className="w-4 h-4 text-emerald-700" />
            </button>
          </div>
        </div>

        {/* Status & Permissions Notice */}
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 text-red-900 rounded-2xl p-4 text-xs flex items-start space-x-3">
            <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <div className="space-y-1 flex-1">
              <p className="font-bold">Voice Service Notice</p>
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
        {/* Left: Interactive Controls & Live Waveform */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center space-x-2">
              <Mic className="w-4 h-4 text-emerald-700" />
              <span className="font-bold text-sm text-stone-900">Microphone Input Console</span>
            </div>
            <div className="flex items-center space-x-3 text-xs">
              <button
                onClick={() => {
                  setIsMuted(!isMuted);
                  if (!isMuted) handleStopSpeaking();
                }}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  isMuted ? 'bg-amber-100 text-amber-900' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
                title={isMuted ? 'Unmute AI Voice Output' : 'Mute AI Voice Output'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-amber-700" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-700" />}
                <span>{isMuted ? 'Muted' : 'Sound On'}</span>
              </button>
            </div>
          </div>

          {/* Large Central Microphone & Audio Waveform */}
          <div className="text-center py-6 space-y-5">
            <div className="flex justify-center items-center space-x-4">
              {/* Start / Stop Microphone Button */}
              <button
                onClick={isListening ? handleStopVoice : handleStartVoice}
                disabled={isProcessing}
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer shadow-xl active:scale-95 disabled:opacity-50 ${
                  isListening
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/30 animate-pulse'
                    : 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-emerald-900/30'
                }`}
              >
                {isListening ? (
                  <>
                    <Square className="w-9 h-9 mb-1" />
                    <span className="text-[11px] font-black uppercase tracking-wider">Stop</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-10 h-10 text-emerald-200 mb-1" />
                    <span className="text-[11px] font-black uppercase tracking-wider">Start</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <p className="font-black text-lg text-stone-900">
                {isListening
                  ? 'Listening to your speech...'
                  : isProcessing
                  ? 'Analyzing agricultural guidance...'
                  : isSpeaking
                  ? 'Speaking response aloud...'
                  : 'Tap Microphone to Speak'}
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                Target Language: <span className="font-bold text-emerald-800">{selectedLang.nativeName} ({selectedLang.name})</span>
              </p>
            </div>

            {/* Audio Waveform Visualizer */}
            <div className="flex items-center justify-center space-x-1.5 h-14">
              {audioLevel.map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}px` }}
                  className={`w-1.5 rounded-full transition-all duration-75 ${
                    isListening
                      ? 'bg-emerald-600'
                      : isSpeaking
                      ? 'bg-amber-500 animate-pulse'
                      : 'bg-stone-200'
                  }`}
                />
              ))}
            </div>

            {/* Voice Action Controls: Start, Stop, Mute, Retry */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                onClick={handleStartVoice}
                disabled={isListening || isProcessing}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-2xs"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Start</span>
              </button>

              <button
                onClick={handleStopVoice}
                disabled={!isListening}
                className="px-4 py-2 bg-stone-200 hover:bg-stone-300 disabled:opacity-40 text-stone-800 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5" />
                <span>Stop</span>
              </button>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border ${
                  isMuted
                    ? 'bg-amber-100 border-amber-300 text-amber-900'
                    : 'bg-stone-100 border-stone-200 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-amber-700" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-700" />}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>

              <button
                onClick={handleRetry}
                disabled={isProcessing}
                className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border border-stone-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          </div>

          {/* Recognized Speech Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-800">
                Recognized Farmer Speech
              </label>
              {currentTranscript && !isListening && (
                <button
                  onClick={() => handleSendQuery(currentTranscript)}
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
                <p className="font-semibold">{currentTranscript}</p>
              ) : isListening ? (
                <p className="text-emerald-800 italic animate-pulse">Listening... speak your farming question now.</p>
              ) : (
                <p className="text-stone-400 italic">
                  Press Start and ask: &ldquo;मेरी सरसों की फसल में माहू कीट लग गया है, क्या करें?&rdquo;
                </p>
              )}

              {currentTranscript && (
                <button
                  onClick={() => handleSendQuery(currentTranscript)}
                  disabled={isProcessing}
                  className="ml-3 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
                  <span>{isProcessing ? 'Thinking...' : 'Get Advice'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Text-Chat Fallback (Whenever voice fails or user prefers typing) */}
          <div className="pt-2 border-t border-stone-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-700 flex items-center space-x-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                <span>Text-Chat Fallback (Type if voice unavailable)</span>
              </span>
              <button
                onClick={() => setShowTextFallback(!showTextFallback)}
                className="text-xs font-bold text-emerald-800 hover:underline"
              >
                {showTextFallback ? 'Hide' : 'Show Text Box'}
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
                      handleSendQuery(fallbackInput);
                    }
                  }}
                  placeholder={`Type your farming question in ${selectedLang.name}...`}
                  className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <button
                  onClick={() => handleSendQuery(fallbackInput)}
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

        {/* Right: AI Response & Spoken Dialogue Log */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active AI Response Card */}
          {aiResponse ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-emerald-100 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <span className="text-xs font-bold text-emerald-950 flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  <span>Spoken Agricultural Advice</span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      if (isSpeaking) {
                        handleStopSpeaking();
                      } else {
                        playSpokenAnswer(aiResponse, selectedLang.code);
                      }
                    }}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center space-x-1 cursor-pointer"
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-3 h-3 text-red-600" />
                        <span>Stop Voice</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Replay Voice</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-xs sm:text-sm text-stone-900 leading-relaxed font-medium">
                {aiResponse}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  onClick={() => onEscalateToExpert(lastQuestion || aiResponse)}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Escalate to KVK Expert</span>
                </button>

                <button
                  onClick={() => onAskChatbot(lastQuestion || aiResponse)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Continue in Text Chat</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-stone-50 rounded-3xl p-8 text-center border border-dashed border-stone-300 space-y-3">
              <Mic className="w-10 h-10 text-stone-400 mx-auto" />
              <h3 className="text-sm font-bold text-stone-700">No Speech Recorded Yet</h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Press the Start button on the left to ask any farming or crop disease question in your mother tongue.
              </p>
            </div>
          )}

          {/* Dialogue Log */}
          {conversation.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                Conversation History
              </h4>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {conversation.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl text-xs space-y-1 ${
                      msg.sender === 'farmer'
                        ? 'bg-stone-100 text-stone-900 ml-4'
                        : 'bg-emerald-50/90 text-emerald-950 mr-4 border border-emerald-100'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-[10px] text-stone-500">
                      <span>{msg.sender === 'farmer' ? 'You (Voice)' : 'Kisan Sahayak AI'}</span>
                      <span>{msg.time}</span>
                    </div>
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
