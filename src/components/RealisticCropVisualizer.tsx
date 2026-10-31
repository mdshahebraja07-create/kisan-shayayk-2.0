import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Sliders,
  Play,
  Pause,
  RotateCcw,
  Wind,
  Sun,
  Eye,
  Microscope,
  Layers,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  ArrowRight,
  Flame,
  Droplets,
  Sprout,
  Activity
} from 'lucide-react';
import { APP_IMAGES } from '../config/assets';
import { LanguageConfig } from '../types/languages';

interface RealisticCropVisualizerProps {
  currentLanguage: LanguageConfig;
  onAskAIAboutDisease: (query: string) => void;
  onOpen3DPlant: () => void;
  onOpenBioScience: () => void;
}

export const RealisticCropVisualizer: React.FC<RealisticCropVisualizerProps> = ({
  currentLanguage,
  onAskAIAboutDisease,
  onOpen3DPlant,
  onOpenBioScience,
}) => {
  // Tabs: 'slider' (Healthy vs Blight comparison) | 'progression' (Animated Day 1-12) | 'microscope' (Cellular & Spores) | 'macro' (Wind & Golden Sun)
  const [activeMode, setActiveMode] = useState<'slider' | 'progression' | 'microscope' | 'macro'>('slider');

  // Slider State (0 to 100%)
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  // Disease Progression Timeline State
  const [progressionDay, setProgressionDay] = useState<number>(1);
  const [isPlayingProgression, setIsPlayingProgression] = useState<boolean>(true);
  const [showPathologyHeatmap, setShowPathologyHeatmap] = useState<boolean>(true);

  // Microscopic View State
  const [stomataOpen, setStomataOpen] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(400); // 100x to 1000x

  // Macro Wind & Sun Simulation State
  const [windIntensity, setWindIntensity] = useState<'calm' | 'breeze' | 'moderate' | 'gust'>('breeze');
  const [timeOfDay, setTimeOfDay] = useState<'sunrise' | 'midday' | 'sunset' | 'monsoon'>('sunrise');

  // Progression playback loop
  useEffect(() => {
    if (!isPlayingProgression || activeMode !== 'progression') return;
    const interval = setInterval(() => {
      setProgressionDay((prev) => (prev >= 12 ? 1 : prev + 1));
    }, 1800);
    return () => clearInterval(interval);
  }, [isPlayingProgression, activeMode]);

  // Handle slider mouse / touch drag
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPos(percent);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDraggingSlider && e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingSlider) {
      handleSliderMove(e.clientX);
    }
  };

  // Timeline stage metadata
  const getTimelineInfo = (day: number) => {
    if (day <= 2) {
      return {
        title: 'Day 1–2: Spore Landing & Germ Tube Extension',
        hindi: 'पहला चरण: बीजाणु का पत्ती की सतह पर चिपकना',
        status: 'Sub-clinical / Asymptomatic',
        severity: 'Early Warning',
        damage: '5% cell invasion',
        spores: 'Low (Adhered conidia)',
        chlorophyll: '98% (Healthy green)',
        action: 'Protective fungicidal or bio-control spray (Trichoderma) is 95% effective at this window.',
        color: 'border-emerald-500 text-emerald-400',
      };
    } else if (day <= 5) {
      return {
        title: 'Day 3–5: Stomatal Penetration & Pinhead Chlorosis',
        hindi: 'दूसरा चरण: पत्तियों पर हल्के पीले धब्बे',
        status: 'Early Incubation',
        severity: 'Warning',
        damage: '25% mesophyll collapse',
        spores: 'Mycelial branching inside leaf veins',
        chlorophyll: '78% (Chlorotic halos forming)',
        action: 'Immediate systemic spray (Propiconazole / Mancozeb) recommended before lesions turn necrotic.',
        color: 'border-amber-500 text-amber-400',
      };
    } else if (day <= 8) {
      return {
        title: 'Day 6–8: Concentric Target-Board Necrotic Lesions',
        hindi: 'तीसरा चरण: गोल छल्लेदार गहरे कत्थई धब्बे',
        status: 'Active Pathological Outbreak',
        severity: 'Critical',
        damage: '60% photosynthetic loss',
        spores: 'Heavy sporulation under high humidity',
        chlorophyll: '45% (Extensive cellular death)',
        action: 'Curative fungicide spray at label dose. Remove heavily infected lower leaves and burn or bury.',
        color: 'border-orange-500 text-orange-400',
      };
    } else {
      return {
        title: 'Day 9–12: Conidial Eruption & Premature Defoliation',
        hindi: 'अंतिम चरण: पत्ती का सूखना और झड़ना',
        status: 'Severe Crop Yield Threat',
        severity: 'Severe Emergency',
        damage: '85% leaf destruction',
        spores: 'Millions of airborne spores spreading to adjacent fields',
        chlorophyll: '18% (Desiccated necrotic tissue)',
        action: 'Emergency escalation to KVK expert. Isolate plot and apply systemic combination anti-fungal.',
        color: 'border-red-500 text-red-400',
      };
    }
  };

  const currentStage = getTimelineInfo(progressionDay);

  // Wind animation speed multiplier
  const getWindDuration = () => {
    switch (windIntensity) {
      case 'calm': return 6;
      case 'breeze': return 3.5;
      case 'moderate': return 2;
      case 'gust': return 1.2;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 select-none">
      {/* Top Banner with realistic badge */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-stone-900 via-emerald-950 to-stone-950 p-6 sm:p-8 text-white shadow-2xl border border-emerald-500/30">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/40 flex items-center space-x-1.5 backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Photorealistic Agricultural Vision & Animation Engine</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-medium border border-amber-400/30">
                Ultra-HD Macro • Real-Time Simulation
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Realistic Crop Pathology & Field Animation
            </h1>
            <p className="text-sm text-gray-300 leading-relaxed">
              Explore photorealistic crop foliage, compare healthy tissue against Alternaria Early Blight with smooth wiping animations, watch day-by-day spore disease progression, and inspect cellular plant dynamics.
            </p>
          </div>

          {/* Quick Tab Selectors */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-stone-900/80 p-2 rounded-2xl border border-emerald-900/60 backdrop-blur-md">
            <button
              onClick={() => setActiveMode('slider')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center text-center gap-1 ${
                activeMode === 'slider'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Healthy vs Diseased</span>
            </button>

            <button
              onClick={() => setActiveMode('progression')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center text-center gap-1 ${
                activeMode === 'progression'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>12-Day Progression</span>
            </button>

            <button
              onClick={() => setActiveMode('microscope')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center text-center gap-1 ${
                activeMode === 'microscope'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Microscope className="w-4 h-4" />
              <span>Cellular Stomata</span>
            </button>

            <button
              onClick={() => setActiveMode('macro')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center text-center gap-1 ${
                activeMode === 'macro'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Wind className="w-4 h-4" />
              <span>Wind & Golden Sun</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODE 1: INTERACTIVE BEFORE / AFTER HEALTHY VS DISEASED SLIDER              */}
      {/* ========================================================================= */}
      {activeMode === 'slider' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div>
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                  Interactive Photographic Comparison
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  Healthy Chlorophyll Foliage vs Early Blight Lesions
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Drag the slider handle left or right to wipe between pristine healthy leaf tissue and concentric Alternaria solani fungal rings.
                </p>
              </div>

              {/* Slider Position Indicator */}
              <div className="flex items-center space-x-3 bg-stone-100 px-4 py-2 rounded-2xl self-start sm:self-auto">
                <span className="text-xs font-bold text-gray-600">Healthy</span>
                <span className="text-sm font-black text-emerald-700">{100 - sliderPos}%</span>
                <div className="w-16 h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all"
                    style={{ width: `${100 - sliderPos}%` }}
                  />
                </div>
                <span className="text-sm font-black text-amber-700">{sliderPos}%</span>
                <span className="text-xs font-bold text-gray-600">Infected</span>
              </div>
            </div>

            {/* Slider Comparison Canvas Frame */}
            <div
              ref={sliderContainerRef}
              onMouseDown={() => setIsDraggingSlider(true)}
              onMouseUp={() => setIsDraggingSlider(false)}
              onMouseLeave={() => setIsDraggingSlider(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={() => setIsDraggingSlider(true)}
              onTouchEnd={() => setIsDraggingSlider(false)}
              onTouchMove={handleTouchMove}
              className="relative mt-6 h-[420px] sm:h-[500px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-2xl border-2 border-stone-800"
            >
              {/* Layer 1: Diseased Tomato Leaf (Full background) */}
              <img
                src={APP_IMAGES.tomatoLeafPathology}
                alt="Diseased Tomato Leaf with Early Blight"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Realistic Animated Pulsing Concentric Pathology Hotspots on Diseased Side */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Hotspot 1: Main concentric ring */}
                <div className="absolute top-[35%] right-[28%] -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.2, 0.7] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                    className="w-20 h-20 rounded-full border-2 border-amber-400 bg-amber-500/20"
                  />
                  <div className="absolute inset-0 m-auto w-3 h-3 rounded-full bg-amber-400 shadow-lg shadow-amber-500/50" />
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-black/80 text-[10px] text-amber-300 font-mono whitespace-nowrap backdrop-blur-xs">
                    Target Ring (Alternaria)
                  </div>
                </div>

                {/* Hotspot 2: Secondary lesion */}
                <div className="absolute top-[62%] right-[35%] -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.15, 0.8] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut', delay: 0.5 }}
                    className="w-14 h-14 rounded-full border-2 border-orange-500 bg-orange-500/20"
                  />
                  <div className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-orange-400" />
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-black/80 text-[10px] text-orange-300 font-mono whitespace-nowrap backdrop-blur-xs">
                    Chlorotic Halo
                  </div>
                </div>
              </div>

              {/* Layer 2: Healthy Foliage (Clipped to Slider Percentage) */}
              <div
                className="absolute inset-0 h-full overflow-hidden pointer-events-none"
                style={{ width: `${100 - sliderPos}%` }}
              >
                <img
                  src={APP_IMAGES.paddyFieldHealthy}
                  alt="Healthy Lush Foliage"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: sliderContainerRef.current ? `${sliderContainerRef.current.clientWidth}px` : '100%' }}
                />

                {/* Healthy side vitality shimmer */}
                <motion.div
                  animate={{ opacity: [0.1, 0.25, 0.1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent"
                />

                {/* Healthy side tag */}
                <div className="absolute top-4 left-4 z-20 flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-900/90 text-emerald-200 text-xs font-bold border border-emerald-500/40 backdrop-blur-md shadow-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Healthy Tissue (100% Chlorophyll)</span>
                </div>
              </div>

              {/* Diseased side tag */}
              <div className="absolute top-4 right-4 z-20 flex items-center space-x-2 px-3 py-1.5 rounded-full bg-red-950/90 text-red-200 text-xs font-bold border border-red-500/40 backdrop-blur-md shadow-lg pointer-events-none">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Early Blight (Fungal Lesions)</span>
              </div>

              {/* Center Divider Line and Draggable Handle */}
              <div
                className="absolute top-0 bottom-0 z-30 flex items-center justify-center -translate-x-1/2 pointer-events-none"
                style={{ left: `${100 - sliderPos}%` }}
              >
                <div className="w-0.5 h-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />

                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute w-11 h-11 rounded-full bg-white text-emerald-900 shadow-2xl flex items-center justify-center border-2 border-emerald-600 cursor-ew-resize pointer-events-auto"
                >
                  <Sliders className="w-5 h-5 text-emerald-800" />
                </motion.div>
              </div>

              {/* Bottom live scan banner */}
              <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between p-3 rounded-xl bg-black/75 backdrop-blur-md text-white text-xs border border-white/10 pointer-events-none">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1.5 text-emerald-400 font-mono text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>SPECTRAL FOLIAR SCAN</span>
                  </div>
                  <span className="hidden sm:inline text-gray-400 font-mono">
                    NDVI Reflectance: {(0.82 - (sliderPos / 100) * 0.54).toFixed(2)}
                  </span>
                </div>
                <div className="text-right font-mono text-[11px] text-amber-300">
                  Slide or drag to compare
                </div>
              </div>
            </div>

            {/* Scientific Diagnostics & Quick Action Row */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div className="flex items-center space-x-2 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Healthy Foliage Parameters</span>
                </div>
                <p className="text-xs text-emerald-900 font-medium leading-relaxed">
                  Mesophyll cells are dense with active chloroplast streaming. Intact cuticle layer repels waterborne pathogen spores. Normal transpiration rate.
                </p>
                <span className="text-[11px] font-mono text-emerald-700 block pt-1">
                  Photosynthetic Rate: 22.4 µmol CO₂/m²·s
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
                <div className="flex items-center space-x-2 text-amber-800 text-xs font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Early Blight Pathology Markers</span>
                </div>
                <p className="text-xs text-amber-900 font-medium leading-relaxed">
                  Concentric rings produced by alternating day/night mycelial growth. Yellow chlorotic margin caused by fungal alternaric acid toxin.
                </p>
                <span className="text-[11px] font-mono text-amber-800 block pt-1">
                  Pathogen: Alternaria solani (Sorauer)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900 text-white space-y-3 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant AI Prescription</span>
                  </span>
                  <p className="text-xs text-gray-300 mt-1 leading-snug">
                    Need dosage and treatment steps for this early blight symptom in your regional language?
                  </p>
                </div>
                <button
                  onClick={() =>
                    onAskAIAboutDisease(
                      'मेरी टमाटर की फसल की पत्तियों पर कत्थई रंग के गोल छल्लेदार धब्बे (Early Blight) दिख रहे हैं। कृपया सुरक्षित कवकनाशी दवा (Mancozeb/Propiconazole) का सही घोल और छिड़काव का समय बताएं।'
                    )
                  }
                  className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors shadow-md"
                >
                  <span>Ask AI Assistant for Treatment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 2: ANIMATED 12-DAY DISEASE PROGRESSION TIMELINE                       */}
      {/* ========================================================================= */}
      {activeMode === 'progression' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                  Dynamic Infection Progression Simulator
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  12-Day Foliar Disease Life-Cycle (Alternaria solani)
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Watch day-by-day spore colonization, halo formation, necrotic concentric collapse, and yield impact.
                </p>
              </div>

              {/* Playback Controls */}
              <div className="flex items-center space-x-2 bg-stone-100 p-1.5 rounded-2xl self-start sm:self-auto">
                <button
                  onClick={() => setIsPlayingProgression(!isPlayingProgression)}
                  className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm flex items-center space-x-1.5 px-3 text-xs font-bold"
                >
                  {isPlayingProgression ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play Simulation</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setProgressionDay(1);
                    setIsPlayingProgression(true);
                  }}
                  className="p-2 rounded-xl bg-white text-gray-700 hover:bg-stone-200 transition-colors text-xs font-semibold"
                  title="Reset to Day 1"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setShowPathologyHeatmap(!showPathologyHeatmap)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                    showPathologyHeatmap
                      ? 'bg-amber-500/20 text-amber-800 border border-amber-300'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  Heatmap: {showPathologyHeatmap ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Timeline Day Scrub Bar */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-gray-600">
                <span className="flex items-center space-x-1 text-emerald-700">
                  <Sprout className="w-4 h-4" />
                  <span>Day 1: Inoculation</span>
                </span>
                <span className="font-extrabold text-sm text-gray-900 bg-stone-200/80 px-3 py-0.5 rounded-full">
                  Current: Day {progressionDay} of 12
                </span>
                <span className="flex items-center space-x-1 text-red-700">
                  <Flame className="w-4 h-4" />
                  <span>Day 12: Severe Outbreak</span>
                </span>
              </div>

              <div className="relative w-full h-3 bg-stone-200 rounded-full cursor-pointer overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-600 rounded-full"
                  animate={{ width: `${(progressionDay / 12) * 100}%` }}
                  transition={{ ease: 'linear', duration: 0.3 }}
                />
              </div>

              {/* Day selector step buttons */}
              <div className="grid grid-cols-12 gap-1 pt-1">
                {Array.from({ length: 12 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    onClick={() => {
                      setProgressionDay(day);
                      setIsPlayingProgression(false);
                    }}
                    className={`py-1 rounded-lg text-[10px] font-bold transition-all ${
                      progressionDay === day
                        ? 'bg-stone-900 text-white shadow-md scale-110'
                        : 'bg-stone-100 text-gray-600 hover:bg-stone-200'
                    }`}
                  >
                    D{day}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Canvas with Realistic Pathology Overlay Animations */}
            <div className="relative mt-6 h-[400px] sm:h-[480px] w-full rounded-2xl overflow-hidden bg-stone-950 border-2 border-stone-800 shadow-2xl">
              <img
                src={APP_IMAGES.tomatoLeafPathology}
                alt="Tomato Leaf Pathology"
                className="w-full h-full object-cover transition-all duration-700"
                style={{
                  filter: `saturate(${1.2 - (progressionDay / 12) * 0.6}) brightness(${
                    1 - (progressionDay / 12) * 0.2
                  }) contrast(${1 + (progressionDay / 12) * 0.3})`,
                }}
              />

              {/* Day Progression Animated Visual Mask */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={progressionDay}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 pointer-events-none"
                >
                  {/* Fungal growth expansion ring */}
                  <div
                    className="absolute top-[35%] right-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-amber-300/80 transition-all duration-700"
                    style={{
                      width: `${24 + progressionDay * 12}px`,
                      height: `${24 + progressionDay * 12}px`,
                      backgroundColor: showPathologyHeatmap
                        ? `rgba(220, 38, 38, ${Math.min(0.65, 0.15 + progressionDay * 0.04)})`
                        : 'transparent',
                    }}
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                      className="w-full h-full rounded-full border border-yellow-300/40"
                    />
                  </div>

                  {/* Secondary infection rings appearing from day 4 */}
                  {progressionDay >= 4 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-[58%] right-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-orange-400/80 transition-all duration-700"
                      style={{
                        width: `${16 + (progressionDay - 3) * 10}px`,
                        height: `${16 + (progressionDay - 3) * 10}px`,
                        backgroundColor: showPathologyHeatmap
                          ? `rgba(234, 88, 12, ${Math.min(0.55, 0.1 + (progressionDay - 3) * 0.05)})`
                          : 'transparent',
                      }}
                    />
                  )}

                  {/* Sporulation particle clouds from Day 8 */}
                  {progressionDay >= 8 && (
                    <div className="absolute inset-0">
                      {Array.from({ length: 18 }).map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + i * 5), 0],
                            y: [0, -40 - i * 4, -80],
                            opacity: [0, 0.8, 0],
                            scale: [0.5, 1.2, 0.2],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 2.2 + (i % 4) * 0.5,
                            delay: (i % 5) * 0.3,
                            ease: 'easeOut',
                          }}
                          className="absolute w-2 h-2 rounded-full bg-amber-300/80 shadow-md shadow-amber-500/50"
                          style={{
                            top: `${35 + (i % 4) * 6}%`,
                            right: `${28 + (i % 5) * 5}%`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Dynamic HUD Overlay */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-white">DAY {progressionDay} OUTBREAK STAGE</span>
                </div>

                <div className={`px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border font-bold ${currentStage.color}`}>
                  {currentStage.severity}
                </div>
              </div>

              {/* Bottom stage summary badge */}
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-black/85 backdrop-blur-md text-white border border-white/10 space-y-2 pointer-events-none">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-black text-amber-300">{currentStage.title}</h3>
                    <p className="text-xs text-gray-300">{currentStage.hindi}</p>
                  </div>
                  <div className="flex items-center space-x-3 text-xs font-mono text-emerald-400">
                    <span>Chlorophyll: {currentStage.chlorophyll}</span>
                    <span>•</span>
                    <span className="text-red-400">Damage: {currentStage.damage}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-300 pt-1 border-t border-white/10">
                  <span className="font-bold text-white">ICAR Recommended Response: </span>
                  {currentStage.action}
                </p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200">
              <button
                onClick={onOpen3DPlant}
                className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold flex items-center space-x-2 transition-colors"
              >
                <Eye className="w-4 h-4 text-emerald-700" />
                <span>Inspect in 3D Plant Lab</span>
              </button>

              <button
                onClick={onOpenBioScience}
                className="px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 text-xs font-bold flex items-center space-x-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-teal-700" />
                <span>View Fungicide Chemistry (PubChem & UniProt)</span>
              </button>

              <button
                onClick={() =>
                  onAskAIAboutDisease(
                    `Day ${progressionDay} पर टमाटर की फसल में अल्टरनेरिया ब्लाइट (Early Blight) का प्रकोप है। क्या इस अवस्था में फसल बच सकती है और कौन सी दवा तुरंत स्प्रे करनी चाहिए?`
                  )
                }
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-2 transition-colors shadow-md"
              >
                <span>Consult Kisan Sahayak AI for Day {progressionDay}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: CELLULAR MICROSCOPE (STOMATA & SPORE PENETRATION)                  */}
      {/* ========================================================================= */}
      {activeMode === 'microscope' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                  Cellular Botanical Microscopy
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  Guard Cells, Stomata Breathing & Fungal Hyphae Invasion
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Interactive cellular simulation illustrating how foliar fungal pathogens penetrate open plant stomata during humid mornings.
                </p>
              </div>

              <div className="flex items-center space-x-3 bg-stone-100 p-2 rounded-2xl self-start sm:self-auto">
                <button
                  onClick={() => setStomataOpen(!stomataOpen)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    stomataOpen
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-stone-300 text-gray-700'
                  }`}
                >
                  <Droplets className="w-3.5 h-3.5" />
                  <span>Stomata: {stomataOpen ? 'OPEN (Day/Humid)' : 'CLOSED (Night/Dry)'}</span>
                </button>

                <div className="flex items-center space-x-1 text-xs font-mono text-gray-600">
                  <span>Zoom:</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(200, z - 100))}
                    className="px-2 py-1 bg-white rounded-lg hover:bg-stone-200 font-bold"
                  >
                    -
                  </button>
                  <span className="font-bold">{zoomLevel}x</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(800, z + 100))}
                    className="px-2 py-1 bg-white rounded-lg hover:bg-stone-200 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Microscopic Circular Reticle View */}
            <div className="relative mt-6 h-[440px] sm:h-[500px] w-full rounded-2xl overflow-hidden bg-radial from-emerald-950 via-stone-950 to-black border-2 border-stone-800 shadow-2xl flex items-center justify-center">
              {/* Circular Reticle HUD */}
              <div className="absolute inset-8 rounded-full border border-emerald-500/20 pointer-events-none flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-dashed border-emerald-400/20" />
                <div className="absolute w-full h-[1px] bg-emerald-500/20" />
                <div className="absolute h-full w-[1px] bg-emerald-500/20" />
              </div>

              {/* Plant Epidermal Cells Pattern */}
              <div className="absolute inset-0 opacity-40 pointer-events-none">
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-3 h-full p-4">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [0.98, 1.02, 0.98],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 4 + (i % 4),
                        ease: 'easeInOut',
                        delay: (i % 6) * 0.4,
                      }}
                      className="rounded-3xl border border-emerald-400/40 bg-emerald-900/30 flex items-center justify-center p-2 relative overflow-hidden"
                    >
                      {/* Active chloroplast particles streaming */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 8 + (i % 5), ease: 'linear' }}
                        className="w-full h-full flex items-center justify-around"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                        <span className="w-1.5 h-1.5 rounded-full bg-green-300/60" />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Central Stomatal Complex with 2 Curved Guard Cells */}
              <div className="relative z-20 flex items-center justify-center">
                {/* Left Guard Cell */}
                <motion.div
                  animate={{
                    scaleX: stomataOpen ? 1.25 : 0.8,
                    x: stomataOpen ? -18 : -3,
                  }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                  className="w-16 h-44 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 border-2 border-emerald-300 shadow-2xl flex flex-col items-center justify-around py-4"
                >
                  <span className="w-3 h-3 rounded-full bg-emerald-200/90 shadow-xs" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-100/90 shadow-xs" />
                  <span className="w-3 h-3 rounded-full bg-emerald-200/90 shadow-xs" />
                </motion.div>

                {/* Stomatal Aperture (Pore) */}
                <motion.div
                  animate={{
                    width: stomataOpen ? 36 : 4,
                    opacity: stomataOpen ? 1 : 0.2,
                  }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                  className="h-32 bg-stone-950 rounded-full border border-emerald-400/40 relative overflow-hidden flex items-center justify-center"
                >
                  {/* Water vapor & CO2 diffusion particles */}
                  {stomataOpen && (
                    <motion.div
                      animate={{ y: [-20, 20], opacity: [0.2, 0.8, 0.2] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      className="w-1.5 h-12 bg-cyan-300/80 rounded-full blur-2xs"
                    />
                  )}
                </motion.div>

                {/* Right Guard Cell */}
                <motion.div
                  animate={{
                    scaleX: stomataOpen ? 1.25 : 0.8,
                    x: stomataOpen ? 18 : 3,
                  }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                  className="w-16 h-44 rounded-full bg-gradient-to-l from-emerald-600 to-green-500 border-2 border-emerald-300 shadow-2xl flex flex-col items-center justify-around py-4"
                >
                  <span className="w-3 h-3 rounded-full bg-emerald-200/90 shadow-xs" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-100/90 shadow-xs" />
                  <span className="w-3 h-3 rounded-full bg-emerald-200/90 shadow-xs" />
                </motion.div>

                {/* Fungal Hypha attempting entry if open */}
                {stomataOpen && (
                  <motion.div
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: -10, opacity: 1 }}
                    transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3.5, ease: 'easeInOut' }}
                    className="absolute -top-16 flex flex-col items-center z-30"
                  >
                    <div className="w-4 h-6 rounded-full bg-amber-600 border border-amber-300 shadow-lg shadow-amber-600/50" />
                    <div className="w-1 h-20 bg-gradient-to-b from-amber-600 to-red-500 rounded-full" />
                    <span className="text-[10px] text-amber-300 font-mono bg-black/80 px-2 py-0.5 rounded-md mt-1 whitespace-nowrap">
                      Germ Tube Penetrating Aperture
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Top HUD */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-emerald-500/30">
                  <Microscope className="w-4 h-4 text-emerald-400" />
                  <span className="font-mono text-emerald-300">
                    OPTICAL MAGNIFICATION: {zoomLevel}X • LEAF LOWER EPIDERMIS
                  </span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-gray-300 font-mono">
                  Guard Cell Turgor: {stomataOpen ? 'High (Turgid)' : 'Low (Flaccid)'}
                </div>
              </div>

              {/* Bottom explanatory note */}
              <div className="absolute bottom-4 inset-x-4 p-3 rounded-xl bg-black/85 backdrop-blur-md text-white text-xs border border-white/10 flex items-center justify-between pointer-events-none">
                <div className="space-y-0.5">
                  <span className="font-bold text-emerald-300">Agricultural Insight: </span>
                  <span className="text-gray-300">
                    Fungal pathogens (Rust, Blight, Powdery Mildew) actively penetrate through open stomatal apertures when dew drops linger. Spraying fungicides early morning protects these vulnerable cellular gateways.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 4: MACRO WIND & GOLDEN SUN ATMOSPHERE                                */}
      {/* ========================================================================= */}
      {activeMode === 'macro' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                  Atmospheric Environmental Dynamics
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  Wind Velocity & Diurnal Sunlight Simulation
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Control wind speeds and daylight angles over photorealistic ripe wheat ears to observe aerodynamic swaying and light diffraction.
                </p>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-2 bg-stone-100 p-2 rounded-2xl self-start sm:self-auto">
                <div className="flex items-center space-x-1 text-xs">
                  <span className="font-bold text-gray-600 px-1">Wind:</span>
                  {(['calm', 'breeze', 'moderate', 'gust'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setWindIntensity(mode)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize transition-all ${
                        windIntensity === mode
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-white text-gray-700 hover:bg-stone-200'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="h-4 w-px bg-stone-300 hidden sm:block" />

                <div className="flex items-center space-x-1 text-xs">
                  <span className="font-bold text-gray-600 px-1">Sun:</span>
                  {(['sunrise', 'midday', 'sunset', 'monsoon'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTimeOfDay(t)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize transition-all ${
                        timeOfDay === t
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'bg-white text-gray-700 hover:bg-stone-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated Animated Wheat Canvas Frame */}
            <div className="relative mt-6 h-[440px] sm:h-[500px] w-full rounded-2xl overflow-hidden bg-stone-950 border-2 border-stone-800 shadow-2xl">
              {/* Photorealistic Wheat Ear Macro Image with Animated Transform */}
              <motion.img
                src={APP_IMAGES.wheatGoldenMacro}
                alt="Ripe Wheat Field Macro"
                animate={{
                  rotate: windIntensity === 'calm' ? [-0.5, 0.5] : windIntensity === 'breeze' ? [-2, 2] : windIntensity === 'moderate' ? [-4.5, 4.5] : [-8, 8],
                  scale: windIntensity === 'gust' ? [1.02, 1.05, 1.02] : [1, 1.01, 1],
                  x: windIntensity === 'gust' ? [-6, 6] : [-2, 2],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: 'reverse',
                  duration: getWindDuration(),
                  ease: 'easeInOut',
                }}
                className="w-full h-full object-cover origin-bottom-center"
                style={{
                  filter:
                    timeOfDay === 'sunrise'
                      ? 'contrast(1.05) saturate(1.15) sepia(0.1)'
                      : timeOfDay === 'midday'
                      ? 'contrast(1.15) brightness(1.1) saturate(1.0)'
                      : timeOfDay === 'sunset'
                      ? 'contrast(1.2) brightness(0.95) saturate(1.3) sepia(0.25)'
                      : 'contrast(0.95) brightness(0.85) saturate(0.8) hue-rotate(10deg)',
                }}
              />

              {/* Floating golden pollen / dew specular particles */}
              <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [-20, 420],
                      x: [0, (i % 2 === 0 ? 1 : -1) * (40 + (i % 5) * 15)],
                      opacity: [0, 0.9, 0],
                      scale: [0.6, 1.4, 0.4],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3 + (i % 5) * 0.8,
                      delay: (i % 8) * 0.4,
                      ease: 'easeInOut',
                    }}
                    className="absolute w-2 h-2 rounded-full bg-amber-200/90 shadow-md shadow-amber-300/80"
                    style={{
                      left: `${(i * 17) % 95}%`,
                      top: `${(i * 13) % 40}%`,
                    }}
                  />
                ))}
              </div>

              {/* Sun Flare overlay according to timeOfDay */}
              {timeOfDay === 'sunrise' && (
                <div className="absolute -top-12 -left-12 w-80 h-80 rounded-full bg-radial from-amber-300/40 via-yellow-500/20 to-transparent pointer-events-none blur-xl" />
              )}
              {timeOfDay === 'sunset' && (
                <div className="absolute -bottom-10 -right-10 w-96 h-96 rounded-full bg-radial from-orange-500/40 via-amber-600/20 to-transparent pointer-events-none blur-xl" />
              )}
              {timeOfDay === 'monsoon' && (
                <div className="absolute inset-0 bg-blue-950/20 pointer-events-none backdrop-blur-2xs" />
              )}

              {/* Top HUD */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20">
                  <Wind className="w-4 h-4 text-emerald-400" />
                  <span className="font-mono text-emerald-300">
                    AERODYNAMIC SIMULATION • {windIntensity.toUpperCase()} (
                    {windIntensity === 'calm'
                      ? '4 km/h'
                      : windIntensity === 'breeze'
                      ? '14 km/h'
                      : windIntensity === 'moderate'
                      ? '26 km/h'
                      : '42 km/h GUSTS'}
                    )
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-amber-400/30 text-amber-300 font-bold capitalize">
                  <Sun className="w-3.5 h-3.5" />
                  <span>{timeOfDay} Lighting</span>
                </div>
              </div>

              {/* Bottom agronomy card */}
              <div className="absolute bottom-4 inset-x-4 p-3 rounded-xl bg-black/80 backdrop-blur-md text-white text-xs border border-white/10 flex items-center justify-between pointer-events-none">
                <p className="text-gray-300">
                  <span className="font-bold text-amber-400">Wind Lodging Threat: </span>
                  {windIntensity === 'gust'
                    ? 'High risk of crop lodging in tall wheat varieties. Apply potassium silicate to strengthen stem lignin.'
                    : 'Optimal pollination and canopy aeration.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
