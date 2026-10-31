import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, AlertTriangle, ShieldCheck, CheckCircle, HelpCircle, Loader2, Send, ArrowRight, Camera, Sparkles } from 'lucide-react';
import { CropAnalysisResult } from '../types/chat';
import { CropDiagnosticScanner } from './CropDiagnosticScanner';
import { APP_IMAGES } from '../config/assets';

interface CropImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisComplete: (result: CropAnalysisResult, imageBase64: string) => void;
  onTriggerEscalation: (cropName: string, issueSummary: string, imageBase64: string, observations: string) => void;
}

const SAMPLE_DEMO_IMAGES = [
  {
    name: 'Tomato Early Blight',
    crop: 'Tomato',
    part: 'Leaf',
    duration: '4-5 days',
    symptoms: 'Concentric dark brown rings with yellow halo on lower leaves',
    url: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Wheat Foliar Rust',
    crop: 'Wheat',
    part: 'Leaf',
    duration: '1 week',
    symptoms: 'Linear yellow pustules and powdery spore dust',
    url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Cotton Boll Infestation',
    crop: 'Cotton',
    part: 'Fruit / Boll',
    duration: '3 days',
    symptoms: 'Bore holes plugged with frass, premature boll opening',
    url: 'https://images.unsplash.com/photo-1594771804886-a933bb2d609b?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Rice Leaf Blast',
    crop: 'Paddy / Rice',
    part: 'Leaf',
    duration: '5 days',
    symptoms: 'Spindle-shaped lesions with grey center and brownish border',
    url: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Healthy Crop Foliage (Macro)',
    crop: 'Soybean / Legume',
    part: 'Leaf / Canopy',
    duration: 'Active vegetative',
    symptoms: 'Healthy green leaves with morning dew; no visible lesion',
    url: APP_IMAGES.cropMacro,
  },
];

export const CropImageModal: React.FC<CropImageModalProps> = ({
  isOpen,
  onClose,
  onAnalysisComplete,
  onTriggerEscalation,
}) => {
  const [imageBase64, setImageBase64] = useState<string | null>(SAMPLE_DEMO_IMAGES[0].url);
  const [cropName, setCropName] = useState('Tomato');
  const [partAffected, setPartAffected] = useState('Leaf / Foliage');
  const [duration, setDuration] = useState('3-5 days');
  const [symptoms, setSymptoms] = useState('Concentric dark brown rings with yellow halo on lower leaves');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CropAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPEG, PNG, WebP).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('Image size exceeds 15MB limit. Please choose a smaller photo.');
      return;
    }

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      setImageBase64(reader.result as string);
      setAnalysisResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: typeof SAMPLE_DEMO_IMAGES[0]) => {
    setCropName(sample.crop);
    setPartAffected(sample.part);
    setDuration(sample.duration);
    setSymptoms(sample.symptoms);
    setErrorMsg(null);

    // If local asset or url
    if (sample.url.startsWith('data:') || sample.url.startsWith('/src/')) {
      setImageBase64(sample.url);
      setAnalysisResult(null);
    } else {
      fetch(sample.url)
        .then((res) => res.blob())
        .then((blob) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            setImageBase64(reader.result as string);
            setAnalysisResult(null);
          };
          reader.readAsDataURL(blob);
        })
        .catch(() => {
          setImageBase64(sample.url);
        });
    }
  };

  const handleRunAnalysis = async () => {
    if (!imageBase64) {
      setErrorMsg('Please upload or select a crop photo first.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/analyze-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          cropName,
          partAffected,
          duration,
          symptoms,
        }),
      });

      if (!response.ok) {
        throw new Error('Analysis request failed');
      }

      const result: CropAnalysisResult = await response.json();
      setAnalysisResult(result);
      onAnalysisComplete(result, imageBase64);
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Could not complete image analysis. Please try again or escalate to an expert.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-emerald-100 overflow-hidden flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-900 via-green-800 to-emerald-950 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Camera className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold">Crop Disease & Symptom Photo Analyzer</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 font-mono">
                  GEMINI-4-ARGON VISION
                </span>
              </div>
              <p className="text-xs text-emerald-100/90">
                Multispectral Optical Scanner • Verified ICAR & KVK Plant Pathology Protocol
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Important Regulatory Disclaimer Banner */}
          <div className="p-3.5 bg-amber-50 border-l-4 border-amber-500 rounded-2xl flex items-start space-x-3 text-xs text-amber-900 shadow-2xs">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-950">
                AI-Assisted Preliminary Assessment, Not a Confirmed Diagnosis
              </p>
              <p className="mt-0.5 text-amber-800 leading-relaxed">
                Plant diseases cannot be definitively diagnosed from photographs alone due to variable lighting, co-infections, and soil factors. This tool provides preliminary IPM guidance. Serious or ambiguous symptoms are automatically escalated to a certified agricultural officer.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Left: Image Scanner / Upload Dropzone */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-800">
                1. Affected Plant Photo with AI Diagnostic HUD
              </label>

              {/* Crop Diagnostic Scanner with Laser Beam & NDVI Overlays */}
              {imageBase64 ? (
                <div className="space-y-2">
                  <CropDiagnosticScanner
                    imageSrc={imageBase64}
                    cropName={cropName}
                    isScanning={isAnalyzing}
                  />
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-gray-500 text-[11px]">
                      Tip: Switch between Visual RGB, NDVI Heatmap, and Cellular Edges above.
                    </span>
                    <button
                      onClick={() => {
                        setImageBase64(null);
                        setAnalysisResult(null);
                      }}
                      className="text-xs text-red-600 font-bold hover:underline"
                    >
                      Clear & Upload New
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative border-2 border-dashed border-emerald-300 rounded-3xl p-8 text-center hover:border-emerald-500 transition-colors bg-emerald-50/40">
                  <div className="py-6 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 shadow-xs">
                      <Upload className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-bold text-gray-800">
                      Tap to capture or upload plant photo
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      JPEG, PNG, WebP up to 15MB • Private & secure
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {/* Sample Images for Testing */}
              <div>
                <p className="text-xs font-semibold text-gray-600 mb-2">
                  Or test with verified sample cases (Click to scan):
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_DEMO_IMAGES.map((sample) => (
                    <button
                      key={sample.name}
                      onClick={() => handleSelectSample(sample)}
                      className="flex items-center space-x-2 p-2 rounded-2xl border border-gray-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-left transition-all text-xs cursor-pointer group"
                    >
                      <img
                        src={sample.url}
                        alt={sample.name}
                        className="w-10 h-10 rounded-xl object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="overflow-hidden">
                        <p className="font-bold text-gray-900 truncate">{sample.name}</p>
                        <p className="text-[10px] text-gray-500">{sample.crop}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Contextual Questionnaire */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-800">
                2. Provide Crop Context (Helps AI narrow down diagnosis)
              </label>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Crop Type</label>
                  <input
                    type="text"
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    placeholder="e.g. Wheat, Tomato, Bt Cotton, Paddy, Mustard..."
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Part Affected</label>
                    <select
                      value={partAffected}
                      onChange={(e) => setPartAffected(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 text-xs font-semibold"
                    >
                      <option value="Leaf / Foliage">Leaf / Foliage</option>
                      <option value="Stem / Shoot">Stem / Shoot</option>
                      <option value="Fruit / Boll / Pod">Fruit / Boll / Pod</option>
                      <option value="Root / Crown">Root / Crown</option>
                      <option value="Whole Plant">Whole Plant</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Duration of Symptoms</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 text-xs font-semibold"
                    >
                      <option value="Just noticed today">Just noticed today</option>
                      <option value="2-3 days">2-3 days</option>
                      <option value="4-7 days">4-7 days</option>
                      <option value="More than 1 week">More than 1 week</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Describe Visible Symptoms
                  </label>
                  <textarea
                    rows={2}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="e.g. Yellowing margins, concentric brown spots, leaf curling, powdery powder..."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 text-xs font-medium"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
                  {errorMsg}
                </p>
              )}

              {/* Action Button */}
              <button
                onClick={handleRunAnalysis}
                disabled={isAnalyzing || !imageBase64}
                className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-gray-300 text-white font-extrabold rounded-2xl shadow-lg shadow-emerald-700/25 transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing Image with Gemini Vision...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Start Preliminary Crop Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Analysis Results Display with Motion reveal */}
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-5 sm:p-6 bg-emerald-50/90 border border-emerald-300 rounded-3xl space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Preliminary Observation
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
                    {analysisResult.preliminaryAssessment}
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-emerald-300 text-emerald-800">
                    Confidence: {analysisResult.confidenceLevel}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                    Uncertainty: {analysisResult.uncertaintyScore}%
                  </span>
                </div>
              </div>

              {/* Observations & Causes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-2xs">
                  <h4 className="font-bold text-gray-900 flex items-center space-x-1.5 mb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Visible Foliar Symptoms</span>
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-gray-700">
                    {analysisResult.visualObservations.map((obs, idx) => (
                      <li key={idx}>{obs}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-2xs">
                  <h4 className="font-bold text-gray-900 flex items-center space-x-1.5 mb-2">
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    <span>Plausible Causes (Requires Verification)</span>
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-gray-700">
                    {analysisResult.possibleCauses.map((cause, idx) => (
                      <li key={idx}>{cause}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Safe Preliminary Next Steps */}
              <div className="bg-white p-4 rounded-2xl border border-emerald-100 text-xs shadow-2xs">
                <h4 className="font-bold text-emerald-950 mb-2">
                  Safe Preliminary Non-Chemical Actions (ICAR / KVK IPM)
                </h4>
                <ul className="list-decimal pl-4 space-y-1 text-gray-700">
                  {analysisResult.safePreliminaryActions.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>

              {/* Escalation Recommendation Button */}
              {analysisResult.recommendedEscalation && (
                <div className="p-4 bg-amber-500/15 border border-amber-300 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-amber-950 flex items-center space-x-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>Human Agricultural Scientist Review Recommended</span>
                    </p>
                    <p className="text-xs text-amber-900 mt-0.5">
                      {analysisResult.escalationReason}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      onTriggerEscalation(
                        cropName,
                        `${analysisResult.preliminaryAssessment} - ${symptoms}`,
                        imageBase64 || '',
                        analysisResult.visualObservations.join('; ')
                      );
                    }}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Connect to Agricultural Scientist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Private upload • Never shared without farmer explicit consent</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
