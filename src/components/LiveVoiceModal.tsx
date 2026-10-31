import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  PhoneCall,
  Loader2,
  AlertCircle,
  Radio,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';

interface LiveVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageConfig;
}

export const LiveVoiceModal: React.FC<LiveVoiceModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [transcriptHistory, setTranscriptHistory] = useState<
    Array<{ sender: 'user' | 'gemini'; text: string; time: string }>
  >([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<
    'idle' | 'connecting' | 'connected' | 'error'
  >('idle');

  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const playbackContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  // Close when modal closes
  useEffect(() => {
    if (!isOpen) {
      handleDisconnect();
    }
  }, [isOpen]);

  const handleConnect = async () => {
    try {
      setConnectionStatus('connecting');
      setErrorMsg(null);

      // 1. Initialize browser audio contexts
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const inputAudioCtx = new AudioCtx({ sampleRate: 16000 });
      audioContextRef.current = inputAudioCtx;

      const outputAudioCtx = new AudioCtx({ sampleRate: 24000 });
      playbackContextRef.current = outputAudioCtx;
      nextStartTimeRef.current = outputAudioCtx.currentTime;

      // 2. Capture microphone stream (16kHz)
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 16000,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      mediaStreamRef.current = stream;

      // 3. Connect to server WebSocket bridge for Gemini 3.8 Live API
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/live?lang=${encodeURIComponent(
        currentLanguage.name
      )}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setConnectionStatus('connected');
        setTranscriptHistory((prev) => [
          ...prev,
          {
            sender: 'gemini',
            text: `Namaste! Connected via Gemini 3.8 Live API in ${currentLanguage.name}. I am listening to your voice.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);

        // Start streaming 16kHz audio
        const source = inputAudioCtx.createMediaStreamSource(stream);
        const processor = inputAudioCtx.createScriptProcessor(4096, 1, 1);
        scriptProcessorRef.current = processor;

        source.connect(processor);
        processor.connect(inputAudioCtx.destination);

        processor.onaudioprocess = (e) => {
          if (isMicMuted || ws.readyState !== WebSocket.OPEN) return;
          const inputData = e.inputBuffer.getChannelData(0);

          // Convert Float32 to 16-bit PCM LE
          const pcmBuffer = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            const s = Math.max(-1, Math.min(1, inputData[i]));
            pcmBuffer[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
          }

          // Convert to base64
          let binary = '';
          const bytes = new Uint8Array(pcmBuffer.buffer);
          for (let i = 0; i < bytes.byteLength; i++) {
            binary += String.fromCharCode(bytes[i]);
          }
          const base64Audio = btoa(binary);

          ws.send(JSON.stringify({ audio: base64Audio }));
        };
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.interrupted) {
            // Cancel pending audio queue
            if (playbackContextRef.current) {
              nextStartTimeRef.current = playbackContextRef.current.currentTime;
            }
            setIsSpeaking(false);
          }

          if (data.audio && playbackContextRef.current) {
            setIsSpeaking(true);
            playPcmChunk(data.audio);
          }

          if (data.transcript) {
            setTranscriptHistory((prev) => [
              ...prev,
              {
                sender: 'gemini',
                text: data.transcript,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]);
          }
        } catch (e) {
          console.error(e);
        }
      };

      ws.onerror = (e) => {
        console.error('WebSocket error:', e);
        setErrorMsg('Live audio session connection error. Reconnecting...');
        setConnectionStatus('error');
      };

      ws.onclose = () => {
        setIsConnected(false);
        setConnectionStatus('idle');
      };
    } catch (err: any) {
      console.error(err);
      setErrorMsg(
        'Could not access microphone or connect to Gemini Live service. Please check mic permissions.'
      );
      setConnectionStatus('error');
    }
  };

  const playPcmChunk = (base64Audio: string) => {
    const ctx = playbackContextRef.current;
    if (!ctx) return;

    // Decode Base64 to ArrayBuffer (16-bit PCM LE, 24kHz)
    const binary = atob(base64Audio);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const int16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 32768.0;
    }

    const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
    audioBuffer.copyToChannel(float32, 0, 0);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const currentTime = ctx.currentTime;
    const startTime = Math.max(currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + audioBuffer.duration;

    source.onended = () => {
      if (ctx.currentTime >= nextStartTimeRef.current) {
        setIsSpeaking(false);
      }
    };
  };

  const handleDisconnect = () => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (playbackContextRef.current) {
      playbackContextRef.current.close();
      playbackContextRef.current = null;
    }
    setIsConnected(false);
    setIsSpeaking(false);
    setConnectionStatus('idle');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="relative bg-gray-950 text-white rounded-3xl max-w-xl w-full shadow-2xl border border-emerald-500/30 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-950 via-gray-900 to-emerald-950 border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-base text-white">Gemini 3.8 Live Voice Assistant</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  REAL-TIME AUDIO
                </span>
              </div>
              <p className="text-xs text-emerald-200/80">
                Low-latency spoken interaction in {currentLanguage.name} ({currentLanguage.nativeName})
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              handleDisconnect();
              onClose();
            }}
            className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Central Audio Visualizer Orb */}
        <div className="p-8 flex flex-col items-center justify-center space-y-6">
          <div className="relative flex items-center justify-center">
            {/* Ambient Radial Waves */}
            {isConnected && (
              <>
                <motion.div
                  animate={{
                    scale: isSpeaking ? [1, 1.4, 1] : [1, 1.15, 1],
                    opacity: isSpeaking ? [0.4, 0.8, 0.4] : [0.2, 0.4, 0.2],
                  }}
                  transition={{ repeat: Infinity, duration: isSpeaking ? 1.2 : 2.5 }}
                  className="absolute w-44 h-44 rounded-full bg-emerald-500/20 blur-md pointer-events-none"
                />
                <motion.div
                  animate={{
                    scale: isSpeaking ? [1.2, 1.6, 1.2] : [1.1, 1.3, 1.1],
                    opacity: isSpeaking ? [0.2, 0.6, 0.2] : [0.1, 0.25, 0.1],
                  }}
                  transition={{ repeat: Infinity, duration: isSpeaking ? 1.5 : 3.0, delay: 0.3 }}
                  className="absolute w-56 h-56 rounded-full bg-teal-500/15 blur-lg pointer-events-none"
                />
              </>
            )}

            {/* Core Talking Orb */}
            <div
              className={`w-32 h-32 rounded-full flex flex-col items-center justify-center border-2 transition-all duration-500 shadow-2xl relative z-10 ${
                isConnected
                  ? isSpeaking
                    ? 'bg-gradient-to-tr from-emerald-600 via-teal-500 to-green-400 border-emerald-300 ring-8 ring-emerald-400/30'
                    : 'bg-gradient-to-tr from-emerald-950 via-teal-900 to-emerald-800 border-emerald-500/50'
                  : 'bg-gray-900 border-gray-700'
              }`}
            >
              {isConnected ? (
                isSpeaking ? (
                  <div className="flex items-end space-x-1 h-8">
                    <span className="w-1.5 bg-white rounded-full animate-wave-1" />
                    <span className="w-1.5 bg-white rounded-full animate-wave-2" />
                    <span className="w-1.5 bg-white rounded-full animate-wave-3" />
                    <span className="w-1.5 bg-white rounded-full animate-wave-4" />
                  </div>
                ) : (
                  <Activity className="w-8 h-8 text-emerald-300 animate-pulse" />
                )
              ) : (
                <Radio className="w-8 h-8 text-gray-500" />
              )}
            </div>
          </div>

          {/* Connection Status Text */}
          <div className="text-center space-y-1">
            <p className="text-sm font-bold text-white">
              {isConnected
                ? isSpeaking
                  ? 'Kisan Sahayak is speaking to you...'
                  : isMicMuted
                  ? 'Microphone Muted'
                  : 'Listening to your voice... Speak freely!'
                : connectionStatus === 'connecting'
                ? 'Connecting to Gemini 3.8 Live API...'
                : 'Ready to connect real-time voice'}
            </p>
            <p className="text-xs text-gray-400">
              {isConnected
                ? 'Hands-free conversational AI • Interrupt anytime by speaking'
                : 'Bridges continuous microphone audio directly to Gemini 3.8 Live'}
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-2xl text-xs text-red-300 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Live Call Control Actions */}
          <div className="flex items-center space-x-3">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                disabled={connectionStatus === 'connecting'}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 text-white font-extrabold rounded-2xl shadow-lg shadow-emerald-600/30 transition-all flex items-center space-x-2 text-sm cursor-pointer"
              >
                {connectionStatus === 'connecting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting WebSocket...</span>
                  </>
                ) : (
                  <>
                    <PhoneCall className="w-4 h-4" />
                    <span>Start Voice Conversation</span>
                  </>
                )}
              </button>
            ) : (
              <>
                <button
                  onClick={() => setIsMicMuted(!isMicMuted)}
                  className={`p-3 rounded-2xl border transition-all ${
                    isMicMuted
                      ? 'bg-red-900/60 border-red-500 text-red-300'
                      : 'bg-gray-800 border-gray-600 text-white hover:bg-gray-700'
                  }`}
                  title={isMicMuted ? 'Unmute Mic' : 'Mute Mic'}
                >
                  {isMicMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>

                <button
                  onClick={handleDisconnect}
                  className="px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl shadow-md transition-all flex items-center space-x-2 text-xs cursor-pointer"
                >
                  <span>End Live Call</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Spoken Transcript Log (Scrollable) */}
        {transcriptHistory.length > 0 && (
          <div className="px-6 py-4 bg-gray-900/80 border-t border-white/10 space-y-2 max-h-48 overflow-y-auto text-xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              Live Session Transcript:
            </span>
            {transcriptHistory.map((t, idx) => (
              <div key={idx} className="space-y-0.5">
                <span className="font-bold text-emerald-400">
                  {t.sender === 'gemini' ? 'Kisan Sahayak Live' : 'You'}:
                </span>
                <p className="text-gray-300 leading-relaxed font-normal">{t.text}</p>
              </div>
            ))}
          </div>
        )}

        {/* Footer info */}
        <div className="px-6 py-3 bg-black/90 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-500 font-mono">
          <span>AUDIO ENGINE: 16kHz PCM UP • 24kHz PCM DOWN</span>
          <span>MODEL: GEMINI-3.8-LIVE</span>
        </div>
      </div>
    </div>
  );
};
