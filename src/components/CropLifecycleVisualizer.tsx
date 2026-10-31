import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Sun, Droplets, ShieldAlert, Sparkles, ArrowRight, Wheat } from 'lucide-react';

interface StageData {
  id: number;
  name: string;
  hindiName: string;
  days: string;
  waterNeed: 'Low' | 'Moderate' | 'Critical (Peak)' | 'Stop Irrigation';
  nutrientAdvice: string;
  pestVigilance: string;
  farmerPrompt: string;
  bgGradient: string;
}

const CROP_STAGES: StageData[] = [
  {
    id: 1,
    name: 'Seed Germination & Sowing',
    hindiName: 'बुवाई एवं अंकुरण',
    days: 'Days 0 - 15',
    waterNeed: 'Moderate',
    nutrientAdvice: 'Basal dose of DAP (50 kg/acre) + Urea (25 kg/acre) placed 5cm below seed zone.',
    pestVigilance: 'Seed treatment with Trichoderma viride @ 4g/kg seed prevents seedling rot & damping-off.',
    farmerPrompt: 'बुवाई के समय कौन सी खाद और बीज उपचार करना सही रहेगा?',
    bgGradient: 'from-amber-900/20 via-emerald-950/20 to-black/30',
  },
  {
    id: 2,
    name: 'Vegetative Tillering & Canopy',
    hindiName: 'कल्ले फूटना व वानस्पतिक वृद्धि',
    days: 'Days 20 - 45',
    waterNeed: 'Critical (Peak)',
    nutrientAdvice: 'First top dressing with Urea (35 kg/acre) after first irrigation (CRI stage in wheat).',
    pestVigilance: 'Watch for sucking pests (aphids/jassids) and early stem borer attacks on young shoots.',
    farmerPrompt: 'कल्ले फूटने के समय पहली सिंचाई और खाद का सही समय क्या है?',
    bgGradient: 'from-emerald-900/20 via-green-950/20 to-black/30',
  },
  {
    id: 3,
    name: 'Flowering & Booting',
    hindiName: 'फूल व बालियां निकलना',
    days: 'Days 50 - 75',
    waterNeed: 'Critical (Peak)',
    nutrientAdvice: 'Foliar spray of 19:19:19 (NPK) or Potassium Nitrate (13:0:45) @ 1% to boost spikelet fertility.',
    pestVigilance: 'High alert for foliar rusts, powdery mildew, and blight. Maintain field drainage.',
    farmerPrompt: 'फूल आते समय फसल को रोगों और कीटों से बचाने के उपाय बताएं।',
    bgGradient: 'from-lime-900/20 via-emerald-950/20 to-black/30',
  },
  {
    id: 4,
    name: 'Grain Milk & Dough Stage',
    hindiName: 'दूधिया दाना भराव',
    days: 'Days 80 - 105',
    waterNeed: 'Moderate',
    nutrientAdvice: 'Avoid excessive nitrogen; ensure soil moisture to avoid shriveled light grains.',
    pestVigilance: 'Inspect for earhead bug or stink bugs puncturing soft milk-stage grains.',
    farmerPrompt: 'दाना भरने के समय दाने की चमक और वजन बढ़ाने के लिए क्या करें?',
    bgGradient: 'from-amber-800/20 via-yellow-950/20 to-black/30',
  },
  {
    id: 5,
    name: 'Physiological Ripening & Harvest',
    hindiName: 'परिपक्वता एवं कटाई',
    days: 'Days 110 - 135',
    waterNeed: 'Stop Irrigation',
    nutrientAdvice: 'No chemical inputs. Stop irrigation 10-14 days prior to harvest for uniform drying.',
    pestVigilance: 'Ensure clean storage bins; treat gunny bags with 5% neem wash against storage weevils.',
    farmerPrompt: 'कटाई के समय नमी का स्तर और सुरक्षित भंडारण के तरीके बताएं।',
    bgGradient: 'from-amber-700/20 via-yellow-900/20 to-black/30',
  },
];

interface CropLifecycleVisualizerProps {
  onAskStageQuestion: (prompt: string) => void;
}

export const CropLifecycleVisualizer: React.FC<CropLifecycleVisualizerProps> = ({
  onAskStageQuestion,
}) => {
  const [activeStageId, setActiveStageId] = useState<number>(2);

  const activeStage = CROP_STAGES.find((s) => s.id === activeStageId) || CROP_STAGES[1];

  return (
    <div className="bg-white rounded-3xl border border-emerald-100 shadow-md p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            Interactive Crop Physiology
          </span>
          <h3 className="text-xl font-extrabold text-gray-900 mt-1 flex items-center space-x-2">
            <Wheat className="w-5 h-5 text-emerald-600" />
            <span>Crop Growth Stages & Real-Time Action Advisory</span>
          </h3>
          <p className="text-xs text-gray-500">
            Select growth stage to inspect water needs, fertilizer timings, and pest vigilance
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200 self-start sm:self-auto">
          {activeStage.days}
        </span>
      </div>

      {/* Stepper Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
        {CROP_STAGES.map((stage) => {
          const isActive = stage.id === activeStageId;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`p-3 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-emerald-700 text-white border-emerald-800 shadow-md scale-102 ring-2 ring-emerald-500/20'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-emerald-50/60 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[10px] opacity-80">
                  0{stage.id}
                </span>
                {isActive && <Sparkles className="w-3.5 h-3.5 text-yellow-300" />}
              </div>
              <div className="mt-2">
                <p className="font-bold text-xs leading-snug">{stage.name}</p>
                <p className={`text-[10px] mt-0.5 ${isActive ? 'text-emerald-100' : 'text-gray-500'}`}>
                  {stage.hindiName}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Animated Stage Visual & Action Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Card 1: Irrigation & Water Schedule */}
          <div className="p-4 rounded-2xl border border-blue-100 bg-blue-50/40 space-y-2">
            <div className="flex items-center space-x-2 text-blue-900 font-bold text-xs">
              <Droplets className="w-4 h-4 text-blue-600" />
              <span>Irrigation Requirement</span>
            </div>
            <p className="text-sm font-extrabold text-blue-950">
              {activeStage.waterNeed}
            </p>
            <p className="text-xs text-blue-900/80 leading-relaxed">
              Timely moisture at this stage governs root depth and tillering vigor. Avoid waterlogging during active sunshine.
            </p>
          </div>

          {/* Card 2: Nutrient / Fertilizer Dosage */}
          <div className="p-4 rounded-2xl border border-emerald-100 bg-emerald-50/40 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-900 font-bold text-xs">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span>Nutrient Dosage (ICAR/KVK)</span>
            </div>
            <p className="text-xs text-emerald-950 leading-relaxed font-medium">
              {activeStage.nutrientAdvice}
            </p>
          </div>

          {/* Card 3: Pest & Disease Vigilance */}
          <div className="p-4 rounded-2xl border border-amber-100 bg-amber-50/40 space-y-2">
            <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Pest & Disease Watch</span>
            </div>
            <p className="text-xs text-amber-950 leading-relaxed font-medium">
              {activeStage.pestVigilance}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action Footer */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100">
        <div className="text-emerald-950 font-medium">
          <span>Ask AI about this stage: </span>
          <span className="font-bold text-emerald-900 italic">"{activeStage.farmerPrompt}"</span>
        </div>
        <button
          onClick={() => onAskStageQuestion(activeStage.farmerPrompt)}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold transition-all shadow-xs flex items-center space-x-1.5 shrink-0"
        >
          <span>Ask Kisan Sahayak AI</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
