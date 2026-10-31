import React from 'react';
import { motion } from 'motion/react';
import {
  Sprout,
  Mic,
  Camera,
  CloudRain,
  ShieldAlert,
  UserCheck,
  FileText,
  PhoneCall,
  Globe,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Activity,
  Layers,
  Database,
  ShieldCheck,
  Radio
} from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { AnimatedArrow } from './common/AnimatedArrow';
import { APP_IMAGES } from '../config/assets';

interface HomePageProps {
  currentLanguage: LanguageConfig;
  onOpenLanguageModal: () => void;
  onStartChat: (initialPrompt?: string) => void;
  onOpenCropScanner: () => void;
  onOpenLiveVoice: () => void;
  onOpenWeather: () => void;
  onOpenTickets: () => void;
  onOpenSchemes: () => void;
  onOpen3DPlant: () => void;
  onOpenBioScience: () => void;
  onOpenHelpline: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentLanguage,
  onOpenLanguageModal,
  onStartChat,
  onOpenCropScanner,
  onOpenLiveVoice,
  onOpenWeather,
  onOpenTickets,
  onOpenSchemes,
  onOpen3DPlant,
  onOpenBioScience,
  onOpenHelpline,
}) => {
  const samplePrompts = [
    {
      lang: 'हिन्दी (Hindi)',
      query: 'मेरी गेहूं की फसल में पत्ते पीले क्यों पड़ रहे हैं और इसे कैसे ठीक करें?',
      topic: 'Yellowing Leaves / Chlorosis',
      badge: 'Nutrient & Disease'
    },
    {
      lang: 'ਪੰਜਾਬੀ (Punjabi)',
      query: 'ਕਣਕ ਦੇ ਪੱਤਿਆਂ ਤੇ ਪੀਲੀ ਧੂੜੀ (Yellow Rust) ਦਿਖ ਰਹੀ ਹੈ। ਕਿਹੜੀ ਦਵਾਈ ਸਪਰੇਅ ਕਰੀਏ?',
      topic: 'Yellow Rust / Stripe Rust',
      badge: 'High Risk Epidemic'
    },
    {
      lang: 'తెలుగు (Telugu)',
      query: 'వరి పంటలో ఆకు ఎండు తెగులు నివారణకు ICAR సిఫార్సు చేసిన మందులు ఏమిటి?',
      topic: 'Bacterial Leaf Blight',
      badge: 'Paddy Care'
    },
    {
      lang: 'मराठी (Marathi)',
      query: 'सोयाबीन आणि कपाशीवरील बोंडअळीच्या नियंत्रणासाठी जैविक उपाय सांगा.',
      topic: 'Pink Bollworm IPM',
      badge: 'Cotton Protection'
    },
    {
      lang: 'বাংলা (Bengali)',
      query: 'ধানের পাতায় ব্লাস্ট রোগের আক্রমণ হয়েছে, কীভাবে ছড়ানো আটকাব?',
      topic: 'Rice Blast Management',
      badge: 'Fungicide Guide'
    },
    {
      lang: 'English',
      query: 'What are the required documents and land e-KYC steps for PM-KISAN installment?',
      topic: 'PM-KISAN Welfare',
      badge: 'Govt Scheme'
    }
  ];

  return (
    <div className="py-6 sm:py-8 space-y-12 max-w-7xl mx-auto">
      {/* 1. HERO BANNER: Clear Vision & Core Purpose */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-green-950 text-white shadow-2xl border border-emerald-700/50">
        {/* Background Visual Texture */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
          <img
            src={APP_IMAGES.farmerHero}
            alt="Lush Indian Agricultural Fields"
            className="w-full h-full object-cover animate-kenburns"
          />
        </div>

        {/* Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 px-6 sm:px-10 py-10 sm:py-14 space-y-8">
          {/* Top Initiative Badge & Language Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>All-India Multilingual AI Agricultural Assistant</span>
              <span className="text-white/40">•</span>
              <span className="text-amber-300 font-bold">22 Official Languages</span>
            </div>

            <button
              onClick={onOpenLanguageModal}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-700/80 text-white border border-emerald-600/50 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-xs"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-300" />
              <span>Language: {currentLanguage.nativeName} ({currentLanguage.name})</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>

          {/* Main Title & Vision Statement */}
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Kisan Sahayak <span className="text-emerald-300">AI</span>
              <span className="block text-xl sm:text-3xl font-extrabold text-emerald-200 mt-1">
                किसान सहायक • One Call. Every Language. Smarter Farming.
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-emerald-100/90 leading-relaxed font-normal">
              Empowering India's 140+ million farmers with real-time agronomic intelligence.
              Ask crop cultivation, pest infestation, and fertilizer questions in your own mother tongue.
              Upload foliar leaf photos for instant diagnostic scanning, check hyperlocal spray windows,
              and connect with authorized Krishi Vigyan Kendra (KVK) agricultural scientists.
            </p>
          </div>

          {/* Core Action Launchpad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <button
              onClick={() => onStartChat()}
              className="group p-4 bg-emerald-600 hover:bg-emerald-500 active:scale-95 rounded-2xl border border-emerald-400/40 text-left transition-all shadow-lg shadow-emerald-950/40 cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                  <Sprout className="w-5 h-5" />
                </div>
                <AnimatedArrow direction="right" size="sm" className="text-emerald-200 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-sm text-white">Ask Farming Chatbot</h3>
                <p className="text-xs text-emerald-100/80 mt-0.5">Type or speak in {currentLanguage.name}</p>
              </div>
            </button>

            <button
              onClick={onOpenCropScanner}
              className="group p-4 bg-white/10 hover:bg-white/15 active:scale-95 backdrop-blur-md rounded-2xl border border-white/20 text-left transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-500/30 flex items-center justify-center text-amber-300">
                  <Camera className="w-5 h-5" />
                </div>
                <AnimatedArrow direction="right" size="sm" className="text-amber-300 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-sm text-white">Diagnose Crop Photo</h3>
                <p className="text-xs text-emerald-100/80 mt-0.5">Instant foliar lesion & pest scan</p>
              </div>
            </button>

            <button
              onClick={onOpenLiveVoice}
              className="group p-4 bg-gradient-to-br from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 active:scale-95 rounded-2xl border border-teal-400/30 text-left transition-all cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                  <Radio className="w-5 h-5 animate-pulse" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white">REAL-TIME</span>
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-sm text-white">Live Voice Call</h3>
                <p className="text-xs text-emerald-100/80 mt-0.5">Hands-free voice consultation</p>
              </div>
            </button>

            <button
              onClick={onOpenWeather}
              className="group p-4 bg-white/10 hover:bg-white/15 active:scale-95 backdrop-blur-md rounded-2xl border border-white/20 text-left transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-sky-500/30 flex items-center justify-center text-sky-300">
                  <CloudRain className="w-5 h-5" />
                </div>
                <AnimatedArrow direction="right" size="sm" className="text-sky-300 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-sm text-white">Agri Weather & Spray</h3>
                <p className="text-xs text-emerald-100/80 mt-0.5">FAO-56 ET₀ & heatwave alerts</p>
              </div>
            </button>
          </div>

          {/* Trust & Grounding Micro-Ribbon */}
          <div className="pt-4 border-t border-emerald-700/60 flex flex-wrap items-center justify-between gap-4 text-xs text-emerald-200">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Grounded in ICAR Packages of Practices & Agricultural Universities</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Offline-Ready PWA (IndexedDB Storage & Cache)</span>
            </div>
            <div className="flex items-center space-x-2">
              <PhoneCall className="w-4 h-4 text-amber-300 shrink-0" />
              <span>National Toll-Free Helpline: <strong className="text-white">1800-180-1551</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 6 PILLARS: Clear Architectural Capabilities */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            Platform Architecture & Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            How Kisan Sahayak AI Solves Farmer Challenges
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Six purpose-built agricultural modules working together seamlessly across desktop, tablet, and low-connectivity mobile devices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Pillar 1 */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">
                1. 22-Language Multilingual Engine
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Complete support for Eighth Schedule Indian languages including Hindi, Punjabi, Bengali, Telugu, Tamil, Marathi, and Gujarati. Preserves native scripts and dialect idioms throughout the conversation.
              </p>
            </div>
            <button
              onClick={() => onStartChat()}
              className="w-full py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 active:scale-95 text-emerald-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Launch Multilingual Chat</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">
                2. Foliar Lesion Camera Diagnosis
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Upload affected plant leaves or crops. The computer vision model inspects visual symptoms (spots, chlorosis, wilting, powdery mildew) and provides preliminary assessments with safe IPM remedies.
              </p>
            </div>
            <button
              onClick={onOpenCropScanner}
              className="w-full py-2.5 px-4 bg-amber-50 hover:bg-amber-100 active:scale-95 text-amber-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Scan Crop Leaf Now</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center">
                <CloudRain className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">
                3. Agro-Meteorology & Spray Windows
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Hyperlocal weather engine computing FAO-56 evapotranspiration (ET₀), soil temperature, and relative humidity. Issues proactive warnings for heatwaves and downpours to prevent fertilizer leaching.
              </p>
            </div>
            <button
              onClick={onOpenWeather}
              className="w-full py-2.5 px-4 bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>View Climate & Spray Index</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">
                4. Human KVK Scientist Escalation
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                When AI uncertainty is high or symptoms indicate potentially catastrophic epidemics (yellow rust, fall armyworm), the case is automatically escalated to certified university agronomists with trackable ticket IDs.
              </p>
            </div>
            <button
              onClick={onOpenTickets}
              className="w-full py-2.5 px-4 bg-purple-50 hover:bg-purple-100 active:scale-95 text-purple-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Track or Submit Ticket</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>

          {/* Pillar 5 */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">
                5. 3D Plant Anatomy & Bio-Science Lab
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Interactive 3D Three.js crop inspection (roots, stem, leaves, spikelet) connected to PubChem agrochemical molecular structures and UniProt pathogen protein databases.
              </p>
            </div>
            <button
              onClick={onOpen3DPlant}
              className="w-full py-2.5 px-4 bg-teal-50 hover:bg-teal-100 active:scale-95 text-teal-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Explore 3D Plant Model</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>

          {/* Pillar 6 */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">
                6. Mandi MSP & Welfare Schemes
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Verified eligibility, required documentation, and claim procedures for central & state initiatives including PM-KISAN, PM Fasal Bima Yojana (PMFBY), Kisan Credit Card (KCC), and e-NAM mandi prices.
              </p>
            </div>
            <button
              onClick={onOpenSchemes}
              className="w-full py-2.5 px-4 bg-rose-50 hover:bg-rose-100 active:scale-95 text-rose-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>View Schemes & Mandi Rates</span>
              <AnimatedArrow direction="right" size="xs" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. MULTILINGUAL VOICE PROMPTS SHOWCASE */}
      <section className="bg-gradient-to-r from-emerald-50 via-teal-50 to-green-50 rounded-3xl p-6 sm:p-8 border border-emerald-200/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Real Voice Queries Across India</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-1">
              Ask in Your Preferred Indian Language
            </h3>
          </div>
          <p className="text-xs text-gray-600 max-w-sm">
            Tap any sample query below to instantly launch the AI assistant with verified ICAR packages of practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {samplePrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onStartChat(item.query)}
              className="group p-4 bg-white hover:bg-emerald-50/80 active:scale-98 border border-emerald-100 rounded-2xl text-left transition-all shadow-2xs hover:shadow-xs cursor-pointer flex flex-col justify-between space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                  {item.lang}
                </span>
                <span className="text-[10px] text-gray-500 font-medium">{item.badge}</span>
              </div>
              <p className="text-xs font-semibold text-gray-800 group-hover:text-emerald-950 leading-relaxed">
                "{item.query}"
              </p>
              <div className="flex items-center justify-between pt-1 border-t border-gray-100 text-[11px] text-emerald-700 font-bold">
                <span>{item.topic}</span>
                <AnimatedArrow direction="right" size="xs" className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. 4-STEP FARMER WORKFLOW: How It Works */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
            Transparent Agronomic Process
          </span>
          <h3 className="text-2xl font-black text-gray-900">
            How Kisan Sahayak AI Operates
          </h3>
          <p className="text-xs text-gray-500">
            Engineered to safeguard farmers against off-label chemical misuse and unauthorized recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {/* Step 1 */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="w-8 h-8 rounded-full bg-emerald-700 text-white font-black text-xs flex items-center justify-center">
                1
              </span>
              <h4 className="font-extrabold text-sm text-gray-900">Spoken / Photo Input</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Farmer speaks in their mother tongue, types, or takes a photo of damaged leaves or pests in the field.
              </p>
            </div>
            <div className="pt-2 flex items-center text-xs text-emerald-700 font-semibold space-x-1">
              <span>Next: University Triage</span>
              <AnimatedArrow direction="right" size="xs" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="w-8 h-8 rounded-full bg-emerald-700 text-white font-black text-xs flex items-center justify-center">
                2
              </span>
              <h4 className="font-extrabold text-sm text-gray-900">ICAR Knowledge Matching</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                AI cross-references symptoms with verified packages of practices from PAU, TNAU, MPKV, and ICAR institutes.
              </p>
            </div>
            <div className="pt-2 flex items-center text-xs text-emerald-700 font-semibold space-x-1">
              <span>Next: Safe Prescription</span>
              <AnimatedArrow direction="right" size="xs" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="w-8 h-8 rounded-full bg-emerald-700 text-white font-black text-xs flex items-center justify-center">
                3
              </span>
              <h4 className="font-extrabold text-sm text-gray-900">Actionable Advisory</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Farmer receives numbered practical steps, IPM biological remedies, and spray waiting periods in their native language.
              </p>
            </div>
            <div className="pt-2 flex items-center text-xs text-emerald-700 font-semibold space-x-1">
              <span>Next: Escalation Protocol</span>
              <AnimatedArrow direction="right" size="xs" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-xs flex items-center justify-center">
                4
              </span>
              <h4 className="font-extrabold text-sm text-gray-900">Scientist Escalation</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                If uncertainty exceeds 40%, the farmer receives a case ID (e.g. KS-2026-8492) and case is reviewed by human KVK scientists.
              </p>
            </div>
            <div className="pt-2 flex items-center text-xs text-amber-700 font-semibold space-x-1">
              <span>Continuous Tracking</span>
              <AnimatedArrow direction="right" size="xs" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. NATIONAL HELPLINE DIRECTORY */}
      <section className="bg-gradient-to-r from-stone-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Emergency Agricultural Assistance
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Official Government Farmer Helplines
            </h3>
            <p className="text-xs text-gray-300">
              Direct telephone escalation available nationwide in all regional Indian languages.
            </p>
          </div>
          <button
            onClick={onOpenHelpline}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 active:scale-95 text-stone-950 font-extrabold rounded-2xl text-xs transition-all flex items-center space-x-2 shrink-0 cursor-pointer shadow-md"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Open Helpline Simulator</span>
            <AnimatedArrow direction="right" size="xs" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 bg-white/10 rounded-2xl border border-white/10 space-y-1">
            <span className="text-[10px] text-emerald-300 font-bold block uppercase">Kisan Call Center</span>
            <span className="text-lg font-black text-white block">1800-180-1551</span>
            <span className="text-[10px] text-gray-300 block">Toll-Free • 22 Languages (6 AM - 10 PM)</span>
          </div>

          <div className="p-4 bg-white/10 rounded-2xl border border-white/10 space-y-1">
            <span className="text-[10px] text-amber-300 font-bold block uppercase">PM-KISAN Helpdesk</span>
            <span className="text-lg font-black text-white block">155261 / 011-24300606</span>
            <span className="text-[10px] text-gray-300 block">Installment & Aadhaar e-KYC Support</span>
          </div>

          <div className="p-4 bg-white/10 rounded-2xl border border-white/10 space-y-1">
            <span className="text-[10px] text-sky-300 font-bold block uppercase">PMFBY Crop Insurance</span>
            <span className="text-lg font-black text-white block">14447</span>
            <span className="text-[10px] text-gray-300 block">Report Calamity Within 72 Hours</span>
          </div>

          <div className="p-4 bg-white/10 rounded-2xl border border-white/10 space-y-1">
            <span className="text-[10px] text-rose-300 font-bold block uppercase">Disaster Management</span>
            <span className="text-lg font-black text-white block">1070</span>
            <span className="text-[10px] text-gray-300 block">Severe Cyclone, Flood & Hailstorms</span>
          </div>
        </div>
      </section>
    </div>
  );
};
