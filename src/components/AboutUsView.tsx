import React from 'react';
import {
  Sprout,
  ShieldCheck,
  Globe,
  PhoneCall,
  UserCheck,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Atom,
  Lock,
  Layers,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { APP_IMAGES } from '../config/assets';

interface AboutUsViewProps {
  onNavigateToTab: (tab: any) => void;
  onOpen3DPlantPreview?: () => void;
}

export const AboutUsView: React.FC<AboutUsViewProps> = ({
  onNavigateToTab,
  onOpen3DPlantPreview,
}) => {
  return (
    <div className="py-6 sm:py-10 space-y-12 max-w-7xl mx-auto">
      {/* 1. Header Banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-4">
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-800">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>About Kisan Sahayak AI · किसान सहायक AI</span>
          <span className="text-stone-300">·</span>
          <span>Digital Public Agricultural Infrastructure</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 leading-tight">
          Bringing Farmers, Artificial Intelligence, and Agricultural Experts Together.
        </h1>

        <p className="text-base sm:text-lg text-stone-600 max-w-4xl leading-relaxed">
          Kisan Sahayak AI is an intelligent agricultural assistance platform built specifically for Indian farmers. 
          Our mission is to make reliable, ICAR-grounded agricultural information and scientific expert assistance accessible to every farmer, 
          regardless of their language, literacy level, or geographical location.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigateToTab('chat')}
            className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-transform active:scale-95 cursor-pointer flex items-center space-x-2"
          >
            <Sprout className="w-4 h-4 text-emerald-300" />
            <span>Consult AI Farming Assistant</span>
          </button>
          <button
            onClick={() => onNavigateToTab('crop_doctor')}
            className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center space-x-2"
          >
            <span>Scan with Crop Doctor</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 2. Core Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-stone-200 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <Globe className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-stone-900">22 Indian Languages + Bhojpuri</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            Language must never be a barrier to agronomic knowledge. The platform supports all 22 Eighth Schedule languages and popular regional dialects so farmers can communicate in their mother tongue.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-stone-900">ICAR & Scientific Grounding</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            AI recommendations are grounded in verified packages of practices from the Indian Council of Agricultural Research (ICAR), Krishi Vigyan Kendras (KVK), and State Agricultural Universities.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-stone-900">Human-in-the-Loop Experts</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            AI handles preliminary triage and basic advisory. Complex or high-risk crop issues are escalated directly to authorized KVK scientists with unique complaint IDs and full audit trails.
          </p>
        </div>
      </section>

      {/* 3. Transparent Telephony Onboarding Status */}
      <section className="bg-amber-50/70 rounded-3xl p-6 sm:p-8 border border-amber-200 space-y-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h2 className="text-base font-bold text-amber-950">
              Transparent Notice: AI Voice Calling Assistant Status
            </h2>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
              The AI Calling Bot technology has been developed and tested. However, an official public toll-free helpline number 
              has not yet been activated because required institutional verification and identity documentation are currently in progress. 
              We do not display a fake or third-party helpline number.
            </p>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
              In the meantime, farmers and agricultural officers can use our <strong>full-featured Live Web Voice Assistant</strong> directly 
              through this website to experience natural spoken conversations in their regional dialect.
            </p>
            <div className="pt-1">
              <button
                onClick={() => onNavigateToTab('voice_assistant')}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Open Voice Assistant Console</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Data Privacy, Ethics, and Farmer Protection */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            Farmer First Governance
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            Privacy, Consent & Responsible AI Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-700">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h3 className="font-bold text-stone-900 flex items-center space-x-1.5">
              <Lock className="w-4 h-4 text-emerald-700" />
              <span>Consent-Based Escalation</span>
            </h3>
            <p className="leading-relaxed">
              No farmer photograph, contact number, or field record is ever shared with third parties or scientific experts without explicit farmer consent.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h3 className="font-bold text-stone-900 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Uncertainty Communication</span>
            </h3>
            <p className="leading-relaxed">
              Computer vision observations are clearly presented as preliminary possibilities, never as guaranteed diagnoses. We never recommend restricted or hazardous chemicals without verified specialist review.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h3 className="font-bold text-stone-900 flex items-center space-x-1.5">
              <Building2 className="w-4 h-4 text-emerald-700" />
              <span>Open Public Repositories</span>
            </h3>
            <p className="leading-relaxed">
              Government schemes and MSP rates reference official central and state portals (pmkisan.gov.in, cacp.dacnet.nic.in, enam.gov.in) with explicit verification dates.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h3 className="font-bold text-stone-900 flex items-center space-x-1.5">
              <Atom className="w-4 h-4 text-emerald-700" />
              <span>Offline-First Resilience</span>
            </h3>
            <p className="leading-relaxed">
              Integrated PWA service worker and IndexedDB persistence ensure crop records, weather advisories, and emergency guidelines remain accessible even in areas with spotty connectivity.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Secondary Utility: Future Educational 3D Plant Lab */}
      {onOpen3DPlantPreview && (
        <section className="bg-stone-50 rounded-3xl p-6 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-stone-500 uppercase">Secondary Educational Lab</div>
            <h3 className="text-sm font-bold text-stone-900">Interactive 3D Plant Anatomy & Bio-Science</h3>
            <p className="text-xs text-stone-600">
              Inspect plant organs (roots, stem, leaves) in 3D WebGL space for educational and agronomic training.
            </p>
          </div>
          <button
            onClick={onOpen3DPlantPreview}
            className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            Launch 3D Plant Lab
          </button>
        </section>
      )}

      {/* 6. Contact & Project Credits */}
      <section className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-10 border border-emerald-900 space-y-4">
        <h2 className="text-xl font-bold">Kisan Sahayak AI Initiative</h2>
        <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-3xl">
          Designed and built to empower India&apos;s 140+ million farmers with real-time agronomic intelligence, 
          bridging traditional extension services with modern conversational AI.
        </p>
        <div className="pt-2 text-xs text-emerald-300/80 space-y-1">
          <p>Official Project Name: Kisan Sahayak AI (किसान सहायक AI)</p>
          <p>Tagline: One Call. Every Language. Smarter Farming.</p>
          <p>Knowledge Partners: Grounded in ICAR, KVK, and State Agricultural Universities data.</p>
        </div>
      </section>
    </div>
  );
};
