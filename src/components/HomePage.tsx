import React from 'react';
import {
  MessageSquareText,
  Scan,
  Mic,
  CloudSun,
  Building2,
  Calendar,
  UserCheck,
  Globe,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  FileText,
  Sprout,
  ShieldCheck,
  AlertTriangle,
  Lock,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { APP_IMAGES } from '../config/assets';

interface HomePageProps {
  currentLanguage: LanguageConfig;
  onOpenLanguageModal: () => void;
  onStartChat: (initialPrompt?: string) => void;
  onOpenCropDoctor: () => void;
  onOpenVoiceAssistant: () => void;
  onOpenWeather: () => void;
  onOpenSchemes: () => void;
  onOpenExpertSupport: () => void;
  onOpenAboutUs: () => void;
  onOpenKnowledgeHub?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentLanguage,
  onOpenLanguageModal,
  onStartChat,
  onOpenCropDoctor,
  onOpenVoiceAssistant,
  onOpenWeather,
  onOpenSchemes,
  onOpenExpertSupport,
  onOpenAboutUs,
  onOpenKnowledgeHub,
}) => {
  return (
    <div className="py-6 sm:py-8 space-y-14 max-w-7xl mx-auto">
      {/* 2 & 3 & 4. HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-white shadow-xl border border-emerald-800/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12 relative z-10">
          <div className="lg:col-span-7 space-y-6">
            {/* Top Identity Tag */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>National Agricultural AI Infrastructure</span>
              <span className="text-white/40">·</span>
              <span>22 Scheduled Languages + Bhojpuri</span>
              <span className="text-white/40">·</span>
              <button
                onClick={onOpenLanguageModal}
                className="underline hover:text-white transition-colors cursor-pointer"
              >
                Change Language ({currentLanguage.nativeName})
              </button>
            </div>

            {/* Hero Titles and Tagline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                KISAN SAHAYAK AI
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-emerald-200">
                किसान सहायक AI
              </p>
              <p className="text-lg sm:text-xl font-medium text-emerald-300/90 italic">
                &ldquo;One Call. Every Language. Smarter Farming.&rdquo;
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl font-normal">
              Your intelligent agricultural companion. Ask farming questions, understand crop problems, 
              explore agricultural schemes, and connect with expert assistance in your preferred language.
            </p>

            {/* PROMINENT ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onStartChat()}
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center space-x-2 cursor-pointer active:scale-98"
              >
                <MessageSquareText className="w-4 h-4 text-white" />
                <span>Chat with AI</span>
              </button>

              <button
                onClick={() => onOpenCropDoctor()}
                className="px-6 py-3.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-2xl font-bold text-sm border border-emerald-600/50 shadow-md transition-all flex items-center space-x-2 cursor-pointer active:scale-98"
              >
                <Scan className="w-4 h-4 text-emerald-200" />
                <span>Crop Doctor</span>
              </button>

              <button
                onClick={onOpenVoiceAssistant}
                className="px-5 py-3.5 bg-amber-600 hover:bg-amber-500 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center space-x-2 cursor-pointer active:scale-98"
              >
                <Mic className="w-4 h-4 text-amber-200" />
                <span>Voice Assistant</span>
              </button>

              {onOpenKnowledgeHub && (
                <button
                  onClick={onOpenKnowledgeHub}
                  className="px-5 py-3.5 bg-emerald-950/80 hover:bg-emerald-950 text-emerald-200 border border-emerald-500/40 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center space-x-2 cursor-pointer active:scale-98"
                  title="Access cached ICAR/KVK verified articles for remote field use without internet"
                >
                  <BookOpen className="w-4 h-4 text-emerald-300" />
                  <span>Field Knowledge Hub</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Visual: Realistic Indian Farmer in Lush Agricultural Field */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-600/30 group">
              <img
                src={APP_IMAGES.farmerHero}
                alt="Indian Farmer in agricultural field"
                className="w-full h-80 sm:h-96 object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-4 p-3 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 text-xs text-stone-200">
                <span className="font-bold text-emerald-300 block mb-0.5">
                  Bridging Farmers, Artificial Intelligence & Agricultural Experts
                </span>
                <span className="text-[11px] text-stone-300">
                  Grounded in ICAR, Krishi Vigyan Kendra (KVK), and State Agricultural University repositories.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTRODUCTION TO KISAN SAHAYAK AI */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-4">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            Introduction to Kisan Sahayak AI
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            Making Agricultural Intelligence Accessible to Every Indian Farmer
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Indian agriculture supports over 140 million farming households, yet timely access to scientific advice remains uneven due to language barriers, remote geography, and digital literacy gaps. 
            <strong> Kisan Sahayak AI</strong> bridges this gap by unifying multilingual conversational intelligence, computer vision foliar diagnostics, and authorized KVK scientist escalation into one cohesive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5 text-xs text-stone-700">
            <h3 className="font-bold text-stone-900 text-sm flex items-center space-x-2">
              <PhoneCall className="w-4 h-4 text-amber-700" />
              <span>Voice-First for Calling Farmers</span>
            </h3>
            <p className="leading-relaxed">
              Designed for farmers who prefer speaking naturally in Bhojpuri, Hindi, Punjabi, Tamil, or Telugu without needing to type or navigate complex forms.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5 text-xs text-stone-700">
            <h3 className="font-bold text-stone-900 text-sm flex items-center space-x-2">
              <Scan className="w-4 h-4 text-emerald-700" />
              <span>Visual Diagnostics for Smartphone Users</span>
            </h3>
            <p className="leading-relaxed">
              Provides camera-assisted foliar pathology scans, interactive crop calendars, local weather spray windows, and verified government schemes.
            </p>
          </div>
        </div>
      </section>

      {/* 6. FIVE MAIN FEATURE CARDS */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            Core Agricultural Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            Five Pillars of Kisan Sahayak AI
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Built from the ground up for Indian agricultural realities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Feature 1: Multilingual AI Chatbot */}
          <div
            onClick={() => onStartChat()}
            className="group bg-white p-6 rounded-3xl border border-stone-200 hover:border-emerald-600 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <MessageSquareText className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-900 text-base group-hover:text-emerald-800 transition-colors">
                Multilingual AI Chatbot
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Ask farming questions in 22 official Indian languages and Bhojpuri. Receive simple, understandable guidance on crops, pests, fertilizers, soil, and cultivation grounded in ICAR data.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Start Conversation</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Feature 2: AI Calling Assistant */}
          <div
            onClick={onOpenVoiceAssistant}
            className="group bg-white p-6 rounded-3xl border border-stone-200 hover:border-amber-600 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Mic className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-900 text-base group-hover:text-amber-800 transition-colors">
                AI Calling Assistant
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Interactive voice assistant supporting natural agricultural conversations. Experience live browser speech recognition and explore the telephony inbound architecture.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-800">
              <span>Open Voice Assistant</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Feature 3: Crop Image Analysis (Crop Doctor) */}
          <div
            onClick={onOpenCropDoctor}
            className="group bg-white p-6 rounded-3xl border border-stone-200 hover:border-emerald-600 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Scan className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-900 text-base group-hover:text-emerald-800 transition-colors">
                Crop Image Analysis
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Upload or capture crop photographs. Our AI vision model analyzes foliar lesions and symptoms, providing preliminary observations and safe IPM next steps.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Diagnose Crop</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Feature 4: Weather & Farming Advisory */}
          <div
            onClick={onOpenWeather}
            className="group bg-white p-6 rounded-3xl border border-stone-200 hover:border-sky-600 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <CloudSun className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-900 text-base group-hover:text-sky-800 transition-colors">
                Weather & Farming Advisory
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Real-time Open-Meteo local weather, temperature, precipitation, humidity, FAO-56 evapotranspiration (ET₀), and validated safe spray windows.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-sky-800">
              <span>View Weather & Advisory</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Feature 5: Agricultural Expert Support */}
          <div
            onClick={onOpenExpertSupport}
            className="group bg-white p-6 rounded-3xl border border-stone-200 hover:border-emerald-600 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between sm:col-span-2 lg:col-span-2"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-900 text-base group-hover:text-emerald-800 transition-colors">
                Agricultural Expert Support & Complaint Tracking
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Submit complex agricultural problems with full consent. Receive a unique complaint ID (e.g. KS-2026-8492), track status across review stages, and read official prescriptions from authorized KVK scientists.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Track Complaints or Access Portal</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW KISAN SAHAYAK AI WORKS */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-6">
        <div className="space-y-1 text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            End-to-End Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            HOW KISAN SAHAYAK AI WORKS
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Clear, transparent, and accountable steps from inquiry to scientific resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
            <div className="w-7 h-7 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
              1
            </div>
            <h4 className="font-bold text-xs text-stone-900">Ask Your Question</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Speak or type your farming problem in your mother tongue.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
            <div className="w-7 h-7 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
              2
            </div>
            <h4 className="font-bold text-xs text-stone-900">Language & Crop Triage</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              AI detects dialect, crop growth stage, and pest symptoms.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
            <div className="w-7 h-7 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
              3
            </div>
            <h4 className="font-bold text-xs text-stone-900">Preliminary Guidance</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Get immediate ICAR-grounded biological and cultural advice.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
            <div className="w-7 h-7 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
              4
            </div>
            <h4 className="font-bold text-xs text-stone-900">Crop Image Analysis</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Upload leaf photos to inspect lesions and disease severity.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="w-7 h-7 rounded-xl bg-amber-600 text-white font-bold text-xs flex items-center justify-center">
              5
            </div>
            <h4 className="font-bold text-xs text-amber-950">Expert Escalation</h4>
            <p className="text-xs text-amber-900 leading-relaxed">
              Escalate to verified KVK scientists with a unique complaint ID.
            </p>
          </div>
        </div>
      </section>

      {/* 8. GOVERNMENT SCHEMES & CROP CALENDAR SHOWCASE */}
      <section className="bg-stone-50 rounded-3xl p-6 sm:p-8 border border-stone-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
              Policy & Regional Agronomy
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">
              Government Schemes & Regional Crop Calendar
            </h2>
            <p className="text-xs text-stone-600">
              Official benefits from PM-KISAN, PMFBY, Soil Health Card, and regional sowing guides.
            </p>
          </div>

          <button
            onClick={onOpenSchemes}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer self-start sm:self-auto shrink-0"
          >
            <span>Explore Schemes & Calendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-2xs space-y-2">
            <span className="text-[10px] font-bold text-emerald-800 uppercase">Direct Benefit Transfer</span>
            <h4 className="font-bold text-sm text-stone-900">PM-KISAN Scheme</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              ₹6,000 yearly income support paid in 3 instalments. Check eligibility and e-KYC guidelines.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-2xs space-y-2">
            <span className="text-[10px] font-bold text-emerald-800 uppercase">Risk Protection</span>
            <h4 className="font-bold text-sm text-stone-900">PM Fasal Bima (PMFBY)</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Comprehensive crop insurance against drought, pest outbreak, and unseasonal rainfall.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-2xs space-y-2">
            <span className="text-[10px] font-bold text-emerald-800 uppercase">Agronomic Timeline</span>
            <h4 className="font-bold text-sm text-stone-900">Regional Crop Calendar</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              State-tailored timelines for Wheat, Paddy, Mustard, and Tomato showing critical irrigation nodes.
            </p>
          </div>
        </div>
      </section>

      {/* 9. FARMER SUPPORT SECTION & TRANSPARENT HELPLINE STATUS */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 space-y-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-bold text-stone-900 text-sm">
              Farmer Support & Public Helpline Status
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Kisan Sahayak AI does not display unauthorized or simulated toll-free numbers as operational telephone helplines. 
              Public telephone registration is currently in process with relevant authorities. 
              Farmers can safely ask questions through our <strong>Multilingual Web Chatbot</strong>, upload leaf photos to <strong>Crop Doctor</strong>, 
              or speak with our <strong>Live Voice Assistant</strong> in the browser.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenExpertSupport}
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center space-x-1 cursor-pointer"
              >
                <span>Track or Submit a Complaint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenAboutUs}
                className="text-xs font-bold text-stone-600 hover:text-stone-900 flex items-center space-x-1 cursor-pointer"
              >
                <span>Read About Us & Ethics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PROFESSIONAL FOOTER */}
      <footer className="pt-8 border-t border-stone-200 text-xs text-stone-500 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Sprout className="w-4 h-4 text-emerald-700" />
            <span className="font-black text-stone-800">KISAN SAHAYAK AI</span>
            <span>· One Call. Every Language. Smarter Farming.</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenAboutUs}
              className="hover:text-emerald-800 transition-colors cursor-pointer"
            >
              About Platform
            </button>
            <button
              onClick={onOpenExpertSupport}
              className="hover:text-emerald-800 transition-colors cursor-pointer"
            >
              Expert Portal
            </button>
            <button
              onClick={onOpenLanguageModal}
              className="hover:text-emerald-800 transition-colors cursor-pointer"
            >
              Language ({currentLanguage.nativeName})
            </button>
          </div>
        </div>

        <div className="text-[11px] text-stone-400 text-center sm:text-left">
          &copy; {new Date().getFullYear()} Kisan Sahayak AI. Grounded in ICAR, KVK, and State Agricultural Universities data. 
          AI outputs provide preliminary observations; always consult local KVK scientists for critical pest and chemical decisions.
        </div>
      </footer>
    </div>
  );
};
