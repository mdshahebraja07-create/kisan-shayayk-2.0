import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2, UserCheck, AlertTriangle, ArrowRight, Loader2, Copy, Check } from 'lucide-react';
import { SupportTicket } from '../types/ticket';
import { LanguageConfig } from '../types/languages';
import { createTicket } from '../db/ticketRepository';
import { AnimatedArrow } from './common/AnimatedArrow';

interface EscalationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageConfig;
  initialCrop?: string;
  initialSummary?: string;
  initialImage?: string;
  initialObservations?: string;
  onTicketCreated: (ticket: SupportTicket) => void;
  onViewTicket: (ticketId: string) => void;
}

const INDIAN_STATES = [
  'Punjab', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra',
  'Rajasthan', 'Gujarat', 'Bihar', 'West Bengal', 'Andhra Pradesh',
  'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Odisha',
  'Assam', 'Chhattisgarh', 'Jharkhand', 'Himachal Pradesh', 'Jammu & Kashmir'
];

export const EscalationModal: React.FC<EscalationModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  initialCrop = 'Wheat',
  initialSummary = '',
  initialImage,
  initialObservations,
  onTicketCreated,
  onViewTicket,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [hasConsent, setHasConsent] = useState(false);
  const [farmerName, setFarmerName] = useState('');
  const [farmerPhone, setFarmerPhone] = useState('');
  const [state, setState] = useState('Punjab');
  const [district, setDistrict] = useState('Ludhiana');
  const [crop, setCrop] = useState(initialCrop);
  const [category, setCategory] = useState<SupportTicket['category']>('Crop Disease');
  const [question, setQuestion] = useState(initialSummary || 'Urgent crop guidance needed from agricultural expert.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<SupportTicket | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmitCase = async () => {
    if (!hasConsent) return;
    setIsSubmitting(true);

    try {
      const ticket = await createTicket({
        farmerName: farmerName.trim() || 'Anonymous Farmer',
        farmerPhone: farmerPhone.trim() || undefined,
        state,
        district,
        crop,
        category,
        language: currentLanguage.name,
        farmerQuestion: question,
        conversationSummary: question,
        imageUrl: initialImage,
        aiPreliminaryObservations: initialObservations || 'Preliminary AI triage recommends human scientist review.',
        uncertaintyScore: 55,
        escalationReason: 'Farmer requested direct human agricultural scientist review under KVK/ICAR protocol.',
        farmerConsentGranted: true,
      });

      setCreatedTicket(ticket);
      onTicketCreated(ticket);
      setStep(4); // Move to Success / Notify step
    } catch (err) {
      console.warn('Error while submitting ticket:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyTicketId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-amber-100 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-amber-700 to-amber-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Talk to an Agricultural Expert</h2>
              <p className="text-xs text-amber-200">
                ICAR / KVK Scientist Escalation Protocol • 7-Step Quality Assurance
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

        {/* Workflow Stepper Indicator */}
        <div className="bg-amber-50/70 border-b border-amber-100 px-6 py-3">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
            <span className={step >= 1 ? 'text-amber-900 font-bold' : ''}>1. Explanation</span>
            <AnimatedArrow direction="right" size="xs" className="text-amber-600" />
            <span className={step >= 2 ? 'text-amber-900 font-bold' : ''}>2. Consent</span>
            <AnimatedArrow direction="right" size="xs" className="text-amber-600" />
            <span className={step >= 3 ? 'text-amber-900 font-bold' : ''}>3. Case Details</span>
            <AnimatedArrow direction="right" size="xs" className="text-amber-600" />
            <span className={step >= 4 ? 'text-emerald-700 font-bold' : ''}>4. Ticket Issued</span>
          </div>
        </div>

        {/* Step Contents */}
        <div className="p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-start space-x-3 text-amber-950">
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm">Why We Recommend Human Agronomist Review</h3>
                  <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                    AI assists with preliminary guidance, but complex symptoms, epidemic risks, or high-investment chemical applications require verified evaluation by an authorized agricultural university or Krishi Vigyan Kendra (KVK) scientist.
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-700">
                <p className="font-semibold text-gray-900">What happens when you escalate?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="font-bold text-gray-900">1. Case Routing</p>
                    <p className="text-gray-600 mt-0.5">Assigned to the relevant regional ICAR/KVK division based on your crop and state.</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="font-bold text-gray-900">2. Unique Ticket ID</p>
                    <p className="text-gray-600 mt-0.5">Track live progress anytime without creating a complicated password account.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shadow-sm"
                >
                  <span>Proceed to Consent</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-gray-900">
                Step 2: Farmer Consent & Privacy Guarantee
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We strictly protect farmer data. No Aadhaar number or unnecessary personal identifiers are required. Only your crop question, location for regional climate context, and any uploaded photo will be shared with the certified expert.
              </p>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasConsent}
                    onChange={(e) => setHasConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                  />
                  <div className="text-xs text-emerald-950 font-medium">
                    <span className="font-bold block">
                      I agree to share this farming inquiry and photo with an authorized agricultural expert.
                    </span>
                    <span className="text-emerald-800 block mt-0.5">
                      (मैं अपनी फसल की यह समस्या और फोटो कृषि विशेषज्ञ के साथ साझा करने की सहमति देता हूँ।)
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!hasConsent}
                  className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 disabled:bg-gray-300 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 disabled:cursor-not-allowed shadow-sm"
                >
                  <span>Continue to Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-gray-900">
                Step 3: Farm & Problem Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Farmer Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Phone Number (Optional - for SMS notification)
                  </label>
                  <input
                    type="tel"
                    value={farmerPhone}
                    onChange={(e) => setFarmerPhone(e.target.value)}
                    placeholder="+91 98765-XXXXX"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">District</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Ludhiana, Pune, Guntur"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Crop</label>
                  <input
                    type="text"
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    placeholder="e.g. Wheat, Tomato, Bt Cotton"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                  >
                    <option value="Crop Disease">Crop Disease</option>
                    <option value="Pest Infestation">Pest Infestation</option>
                    <option value="Soil & Nutrition">Soil & Nutrition</option>
                    <option value="Irrigation">Irrigation</option>
                    <option value="Government Scheme">Government Scheme</option>
                    <option value="Emergency Advisory">Emergency Advisory</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Summary of Farming Problem
                </label>
                <textarea
                  rows={2}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white text-xs"
                />
              </div>

              {initialImage && (
                <div className="flex items-center space-x-2 p-2 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>1 crop photograph attached with consent</span>
                </div>
              )}

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmitCase}
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-amber-700 hover:bg-amber-800 disabled:bg-gray-300 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-2 shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating Case Ticket...</span>
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-4 h-4" />
                      <span>Submit Case to KVK Agronomist</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 4 && createdTicket && (
            <div className="space-y-5 text-center py-2 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Case Successfully Created
                </span>
                <h3 className="text-xl font-extrabold text-gray-900 mt-2">
                  Support Ticket ID
                </h3>

                {/* Ticket ID Display */}
                <div className="mt-3 inline-flex items-center space-x-2 px-5 py-2.5 bg-gray-100 border-2 border-dashed border-emerald-400 rounded-2xl">
                  <span className="font-mono text-xl font-extrabold text-emerald-900 tracking-wider">
                    {createdTicket.id}
                  </span>
                  <button
                    onClick={() => copyTicketId(createdTicket.id)}
                    className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-600 transition-colors"
                    title="Copy Ticket ID"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-left text-xs space-y-2 text-emerald-950">
                <p className="font-bold flex items-center space-x-1.5">
                  <span>Routing to:</span>
                  <span className="text-emerald-800 font-extrabold">
                    {createdTicket.state} State KVK / ICAR Regional Research Station
                  </span>
                </p>
                <p className="text-emerald-900">
                  Current Status: <span className="font-bold uppercase tracking-wider">{createdTicket.status}</span>
                </p>
                <p className="text-gray-600 text-[11px] leading-relaxed">
                  No expert is contacted without real verification. Your case is queued for certified review. You can check the live status at any time using your Ticket ID.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onViewTicket(createdTicket.id);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
                >
                  Track This Ticket Now
                </button>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold"
                >
                  Return to Chat
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
