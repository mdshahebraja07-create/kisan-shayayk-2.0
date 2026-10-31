import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhoneCall, MessageSquare, ShieldCheck, ArrowRight, CheckCircle2, Clock, Smartphone, Volume2, AlertCircle, Sparkles } from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { ALL_LANGUAGES } from '../config/languages';
import { APP_IMAGES } from '../config/assets';

interface HelplineSimulatorModalProps {
  currentLanguage: LanguageConfig;
}

export const HelplineSimulatorModal: React.FC<HelplineSimulatorModalProps> = ({ currentLanguage }) => {
  const [callerPhone, setCallerPhone] = useState('+91 98765-43210');
  const [selectedLangCode, setSelectedLangCode] = useState(currentLanguage.code);
  const [callActive, setCallActive] = useState(false);
  const [callStep, setCallStep] = useState<1 | 2 | 3 | 4>(1);
  const [smsSent, setSmsSent] = useState(false);
  const [smsData, setSmsData] = useState<any>(null);
  const [generatedTicketId, setGeneratedTicketId] = useState<string | null>(null);

  const handleStartCall = async () => {
    setCallActive(true);
    setCallStep(1);
    setSmsSent(false);

    try {
      const res = await fetch('/api/helpline/simulate-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callerPhone,
          selectedLanguage: selectedLangCode,
          issueSummary: 'Voice call initiated by farmer',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setGeneratedTicketId(data.allocatedTicketId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendPhotoSms = async () => {
    try {
      const res = await fetch('/api/helpline/simulate-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: callerPhone,
          ticketId: generatedTicketId || 'KS-2026-9021',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSmsData(data);
        setSmsSent(true);
        setCallStep(4);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const selectedLangObj = ALL_LANGUAGES.find((l) => l.code === selectedLangCode) || currentLanguage;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Banner with Photorealistic Background Animation */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-800/40">
        {/* Photorealistic Ken Burns Animated Backdrop */}
        <div className="absolute inset-0 overflow-hidden opacity-35 pointer-events-none">
          <img
            src={APP_IMAGES.helplineAgent}
            alt="Kisan Helpline Call Center"
            className="w-full h-full object-cover animate-kenburns scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/85 to-transparent" />
        </div>

        {/* Ambient floating motes */}
        <div className="absolute top-4 left-1/3 w-2 h-2 rounded-full bg-emerald-400/50 blur-2xs animate-pollen-1 pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-400/30 backdrop-blur-xs flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>Helpline & SMS Architecture Preview</span>
            </span>
            <span className="text-xs text-emerald-200/90 font-mono">Toll-Free 1800-180-1551</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 text-white">
            Toll-Free Agricultural Helpline & SMS Integration
          </h1>
          <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed">
            One Call. Every Language. Smarter Farming. Designed for rural farmers with limited digital literacy or basic feature phones. Seamlessly bridges telephony IVR, voice AI in 22 languages, and secure SMS photo-upload tokens.
          </p>
        </div>
      </div>

      {/* Simulator Notice */}
      <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-2xl flex items-start space-x-3 text-xs text-amber-900">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-amber-950">
            Interactive Technical Simulator (Demo Sandbox)
          </p>
          <p className="mt-0.5 text-amber-800">
            This module showcases the planned telephony architecture. External SIP trunking and telecom provider SMS gateways (e.g. Jio/Airtel/Twilio) connect via the modular backend endpoints demonstrated below without altering the core AI engine.
          </p>
        </div>
      </div>

      {/* Simulator Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Phone Call Simulation */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Inbound Call Workflow</h3>
              <p className="text-xs text-gray-500">Toll-free IVR Voice Gateway</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Simulated Farmer Mobile Number
              </label>
              <input
                type="text"
                value={callerPhone}
                onChange={(e) => setCallerPhone(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-sm font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Spoken Dialect / Language
              </label>
              <select
                value={selectedLangCode}
                onChange={(e) => setSelectedLangCode(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs font-semibold"
              >
                {ALL_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>

            {!callActive ? (
              <button
                onClick={handleStartCall}
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Simulate Inbound Call (1800-180-1551)</span>
              </button>
            ) : (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-4 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-bold text-emerald-950 text-xs">Call In Progress (Toll-Free)</span>
                  </div>
                  <span className="font-mono text-xs text-gray-500">00:42</span>
                </div>

                {/* IVR Voice Playback Simulation */}
                <div className="p-3 bg-white rounded-xl border border-emerald-100 space-y-2">
                  <div className="flex items-center space-x-1.5 text-emerald-800 font-bold text-xs">
                    <Volume2 className="w-4 h-4 text-emerald-600" />
                    <span>IVR Audio Prompt ({selectedLangObj.name}):</span>
                  </div>
                  <p className="text-gray-700 italic text-xs leading-relaxed">
                    "{selectedLangObj.greeting}"
                  </p>
                </div>

                {/* Interactive Steps in Call */}
                <div className="space-y-2">
                  <span className="font-semibold text-gray-700 block text-xs">Simulated Farmer Problem:</span>
                  <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-800">
                    "Sir, my cotton bolls are dropping and small pink worms are inside. What should I spray?"
                  </div>

                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
                    <span className="font-bold text-amber-950 block text-xs">
                      AI Triage Decision: Visual Inspection Required
                    </span>
                    <p className="text-xs text-amber-900 leading-relaxed">
                      "To advise safe chemical dosages for pink bollworm, we need to inspect the flower rosette and boll bore holes. We can send a secure photo-upload link to your mobile number via SMS."
                    </p>
                    <button
                      onClick={handleSendPhotoSms}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-xs transition-colors flex items-center space-x-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Dispatch Secure Photo Upload SMS</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setCallActive(false)}
                  className="w-full py-2 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-xl text-xs transition-colors"
                >
                  End Simulated Call
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: SMS Gateway & Tokenized Photo Upload */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">SMS Photo Link Delivery</h3>
              <p className="text-xs text-gray-500">Short-Lived Private Token Architecture</p>
            </div>
          </div>

          {smsSent && smsData ? (
            <div className="space-y-4 text-xs animate-fade-in">
              <div className="p-4 bg-gray-900 text-white rounded-2xl space-y-2 font-mono">
                <div className="flex items-center justify-between text-gray-400 text-[10px]">
                  <span>SMS GATEWAY DISPATCH</span>
                  <span className="text-emerald-400 font-bold">{smsData.status}</span>
                </div>
                <p className="text-emerald-300 text-xs">{smsData.message}</p>
                <div className="pt-2 border-t border-gray-800 text-[10px] text-gray-400">
                  Valid for: {smsData.validForHours} Hours • Recipient: {smsData.deliveredTo}
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                <span className="font-bold text-emerald-950 block">Associated Support Case</span>
                <p className="font-mono text-sm font-extrabold text-emerald-800">
                  Ticket ID: {generatedTicketId || 'KS-2026-9021'}
                </p>
                <p className="text-emerald-900 text-xs leading-relaxed">
                  When the farmer taps the short link on their smartphone, the uploaded photo automatically binds to this ticket and notifies the KVK plant pathologist.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl text-center space-y-2 text-gray-500 text-xs">
              <MessageSquare className="w-8 h-8 mx-auto text-gray-400" />
              <p className="font-semibold text-gray-700">No active SMS transaction</p>
              <p className="text-gray-500">
                Initiate the call simulation on the left and tap "Dispatch Secure Photo Upload SMS" to test token generation.
              </p>
            </div>
          )}

          {/* Architecture Specification Checklist */}
          <div className="space-y-2 text-xs border-t border-gray-100 pt-4">
            <span className="font-bold text-gray-900 block">Planned Production Telephony Stack:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-600">
              <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="font-bold text-gray-800 block">1. SIP Trunk & IVR</span>
                <span>Toll-free 1800 termination with DTMF language selection</span>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="font-bold text-gray-800 block">2. Multilingual ASR</span>
                <span>Gemini 3.5 audio transcription for spoken dialects</span>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="font-bold text-gray-800 block">3. SMS Gateway</span>
                <span>DLT-registered Indian telemarketer route (Govt standard)</span>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="font-bold text-gray-800 block">4. Live Agent Transfer</span>
                <span>Fallback to on-duty KVK agronomist when uncertainty &gt; 40%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
