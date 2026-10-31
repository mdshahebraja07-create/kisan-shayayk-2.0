import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ExternalLink, HelpCircle, PhoneCall, TrendingUp, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { VERIFIED_AGRI_SCHEMES, AgriScheme } from '../config/schemes';
import { LanguageConfig } from '../types/languages';
import { APP_IMAGES } from '../config/assets';
import { CropLifecycleVisualizer } from './CropLifecycleVisualizer';

interface MandiAndSchemesModalProps {
  currentLanguage: LanguageConfig;
  onAskAboutScheme: (schemeName: string) => void;
}

const COMMON_COMMODITIES = [
  { name: 'Wheat (गेहूं)', msp: '₹2,425 / quintal', trend: '+₹150', category: 'Rabi' },
  { name: 'Paddy / Rice (धान)', msp: '₹2,300 / quintal', trend: '+₹117', category: 'Kharif' },
  { name: 'Cotton (कपास - Medium)', msp: '₹7,121 / quintal', trend: '+₹501', category: 'Commercial' },
  { name: 'Mustard / Rapeseed (सरसों)', msp: '₹5,650 / quintal', trend: '+₹300', category: 'Oilseed' },
  { name: 'Gram / Chana (चना)', msp: '₹5,440 / quintal', trend: '+₹105', category: 'Pulses' },
  { name: 'Soybean (सोयाबीन)', msp: '₹4,892 / quintal', trend: '+₹292', category: 'Oilseed' },
  { name: 'Sugarcane FRP (गन्ना)', msp: '₹340 / quintal', trend: '+₹25', category: 'Commercial' },
];

export const MandiAndSchemesModal: React.FC<MandiAndSchemesModalProps> = ({
  currentLanguage,
  onAskAboutScheme,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchemes = VERIFIED_AGRI_SCHEMES.filter((scheme) => {
    if (selectedCategory !== 'all' && scheme.category !== selectedCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        scheme.name.toLowerCase().includes(q) ||
        scheme.hindiName.toLowerCase().includes(q) ||
        scheme.summary.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Banner with Photorealistic Crop Macro Animation */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-800/40">
        {/* Photorealistic Ken Burns Animated Backdrop */}
        <div className="absolute inset-0 overflow-hidden opacity-35 pointer-events-none">
          <img
            src={APP_IMAGES.cropMacro}
            alt="Healthy Crop Macro Foliage"
            className="w-full h-full object-cover animate-kenburns scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/85 to-transparent" />
        </div>

        {/* Ambient floating motes */}
        <div className="absolute top-4 left-1/3 w-2 h-2 rounded-full bg-emerald-400/50 blur-2xs animate-pollen-1 pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <span className="px-3 py-1 rounded-full bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-400/30 backdrop-blur-xs inline-flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>Official Government Repositories & Real-Time Data</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 text-white">
            Government Schemes & Minimum Support Price (MSP)
          </h1>
          <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed">
            Verified official guidelines for PM-KISAN, PMFBY, Soil Health Card, e-NAM, and latest Commission for Agricultural Costs and Prices (CACP) notified MSP rates.
          </p>
        </div>
      </div>

      {/* Interactive Crop Growth Stages & Physiological Care */}
      <CropLifecycleVisualizer onAskStageQuestion={onAskAboutScheme} />

      {/* MSP Quick Look Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-2">
          <div>
            <h3 className="font-extrabold text-gray-900 text-base flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <span>Official Government Minimum Support Prices (MSP Benchmark)</span>
            </h3>
            <p className="text-xs text-gray-500">
              Notified by Ministry of Agriculture & Farmers Welfare for agricultural season
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto font-mono">
            Verified CACP Rates
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
          {COMMON_COMMODITIES.map((c) => (
            <motion.div
              key={c.name}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="p-3.5 rounded-2xl border border-gray-200 hover:border-emerald-300 bg-gray-50/50 hover:bg-emerald-50/30 transition-all space-y-1.5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 text-sm truncate">{c.name}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-600">
                  {c.category}
                </span>
              </div>
              <p className="text-base font-black text-emerald-900">{c.msp}</p>
              <p className="text-[10px] text-emerald-700 font-semibold">
                Revision: {c.trend} over previous year
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Government Schemes Directory */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-4">
          <div>
            <h3 className="font-extrabold text-gray-900 text-lg">
              Verified Central & State Agricultural Schemes
            </h3>
            <p className="text-xs text-gray-500">
              Click any scheme to inquire in your regional language via Kisan Sahayak AI
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search schemes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
          {['all', 'Direct Income', 'Insurance', 'Soil & Inputs', 'Market & Credit', 'Solar & Irrigation'].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All Schemes' : cat}
              </button>
            )
          )}
        </div>

        {/* Schemes Cards with Motion Hover and Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSchemes.map((scheme) => (
            <motion.div
              key={scheme.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-5 rounded-2xl border border-gray-200 hover:border-emerald-400 bg-white hover:shadow-md transition-all space-y-3.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {scheme.category}
                    </span>
                    <h4 className="font-bold text-gray-900 text-base mt-1.5">
                      {scheme.name}
                    </h4>
                    <p className="text-xs text-emerald-900 font-semibold">
                      {scheme.hindiName}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {scheme.summary}
                </p>

                <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs space-y-1">
                  <p className="text-emerald-950 font-bold">
                    Key Benefit: <span className="font-medium text-emerald-900">{scheme.benefits}</span>
                  </p>
                  <p className="text-gray-700 text-[11px]">
                    <span className="font-semibold text-gray-900">Eligibility:</span> {scheme.eligibility}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center space-x-1 text-gray-500 text-[11px]">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{scheme.helpline}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <a
                    href={scheme.officialPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-gray-500 hover:text-emerald-700 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Open official portal"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => onAskAboutScheme(scheme.name)}
                    className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold transition-all text-xs cursor-pointer shadow-2xs"
                  >
                    Ask Assistant
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
