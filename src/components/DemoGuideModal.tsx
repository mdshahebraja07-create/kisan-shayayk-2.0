import React from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles, BookOpen, ShieldCheck, PhoneCall, Image, UserCheck } from 'lucide-react';

interface DemoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScenario: (scenario: 'tomato_blight' | 'wheat_rust' | 'pm_kisan' | 'expert_portal' | 'helpline') => void;
}

export const DemoGuideModal: React.FC<DemoGuideModalProps> = ({
  isOpen,
  onClose,
  onSelectScenario,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-emerald-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-800 to-green-700 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Judge & Evaluator Demo Guide</h2>
              <p className="text-xs text-emerald-100/90">
                End-to-End Walkthrough of Kisan Sahayak AI Prototype
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-gray-700">
          {/* Main Product Principle Callout */}
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-950 space-y-1">
            <span className="font-extrabold uppercase tracking-wider text-[11px] text-emerald-800 block">
              Core Operating Philosophy
            </span>
            <p className="text-sm font-bold italic">
              “Answer when the evidence is sufficient. Ask when information is missing. Connect to a human expert when the problem cannot be safely resolved by AI.”
            </p>
          </div>

          {/* 5-Step Evaluation Scenarios */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm">
              Recommended 1-Click Evaluation Scenarios
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 hover:border-emerald-400 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 flex items-center space-x-1">
                    <Image className="w-4 h-4 text-emerald-600" />
                    <span>1. Crop Vision Analysis</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Gemini 4 Argon
                  </span>
                </div>
                <p className="text-gray-600 text-[11px]">
                  Analyze Tomato Early Blight with visible foliar spots. Tests preliminary assessment disclaimer, IPM steps, and uncertainty.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onSelectScenario('tomato_blight');
                  }}
                  className="w-full py-1.5 bg-emerald-700 text-white rounded-xl font-bold text-[11px] hover:bg-emerald-800 transition-colors"
                >
                  Test Tomato Vision
                </button>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 hover:border-emerald-400 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 flex items-center space-x-1">
                    <UserCheck className="w-4 h-4 text-amber-600" />
                    <span>2. 7-Step Expert Escalation</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    High Risk Loop
                  </span>
                </div>
                <p className="text-gray-600 text-[11px]">
                  Ask about sudden dying wheat or pink bollworm. AI flags uncertainty &gt;40% and launches the consent and ticket creation flow.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onSelectScenario('wheat_rust');
                  }}
                  className="w-full py-1.5 bg-amber-600 text-white rounded-xl font-bold text-[11px] hover:bg-amber-700 transition-colors"
                >
                  Trigger Escalation Flow
                </button>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 hover:border-emerald-400 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 flex items-center space-x-1">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>3. Google Search Grounding</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                    Real-time Web
                  </span>
                </div>
                <p className="text-gray-600 text-[11px]">
                  Inquire about PM-KISAN 2026 instalment date or mandi MSP. AI grounds response with official gov.in links.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onSelectScenario('pm_kisan');
                  }}
                  className="w-full py-1.5 bg-blue-600 text-white rounded-xl font-bold text-[11px] hover:bg-blue-700 transition-colors"
                >
                  Test Search Grounding
                </button>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 hover:border-emerald-400 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 flex items-center space-x-1">
                    <UserCheck className="w-4 h-4 text-purple-600" />
                    <span>4. Scientist Portal & Resolution</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                    KVK Portal
                  </span>
                </div>
                <p className="text-gray-600 text-[11px]">
                  Log in as Dr. Gurpreet Singh (PAU Ludhiana), assign a case, issue certified advice, and verify farmer view update.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onSelectScenario('expert_portal');
                  }}
                  className="w-full py-1.5 bg-purple-600 text-white rounded-xl font-bold text-[11px] hover:bg-purple-700 transition-colors"
                >
                  Open Expert Portal
                </button>
              </div>
            </div>
          </div>

          {/* Language Coverage & Compliance */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <h4 className="font-bold text-gray-900">Eighth Schedule Multilingual Engine</h4>
            <p className="text-gray-600 leading-relaxed text-[11px]">
              Kisan Sahayak AI supports all 22 official Eighth Schedule languages (Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati, Kannada, Malayalam, Odia, Punjabi, Assamese, Maithili, Urdu, Sanskrit, Nepali, Kashmiri, Sindhi, Konkani, Dogri, Manipuri, Bodo, Santali) plus English, with regional speech support and extensible dialect dictionaries.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-emerald-700 text-white rounded-xl font-bold text-xs hover:bg-emerald-800 transition-colors"
          >
            Got it, Let's Start
          </button>
        </div>
      </div>
    </div>
  );
};
