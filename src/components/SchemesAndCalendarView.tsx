import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Search,
  Filter,
  Wheat,
  Droplets,
  Sprout,
  Sun,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  FileText,
  Clock,
  Sparkles,
  MapPin
} from 'lucide-react';
import { VERIFIED_AGRI_SCHEMES, AgriScheme } from '../config/schemes';
import { LanguageConfig } from '../types/languages';
import { APP_IMAGES } from '../config/assets';

interface SchemesAndCalendarViewProps {
  currentLanguage: LanguageConfig;
  onAskAboutScheme: (schemeName: string) => void;
  onAskAboutCropStage: (prompt: string) => void;
}

// Regional Crop Calendar Data
interface RegionalCropData {
  crop: string;
  hindiName: string;
  season: 'Rabi' | 'Kharif' | 'Zaid';
  sowingWindow: string;
  harvestWindow: string;
  totalDurationDays: number;
  stages: {
    stage: string;
    dayRange: string;
    irrigation: string;
    fertilizer: string;
    pestCare: string;
  }[];
}

const REGIONAL_CALENDAR: Record<string, RegionalCropData[]> = {
  default: [
    {
      crop: 'Wheat (गेहूं)',
      hindiName: 'गेहूं',
      season: 'Rabi',
      sowingWindow: 'Nov 1 - Nov 25 (Timely) / Dec 1 - Dec 15 (Late)',
      harvestWindow: 'March 25 - April 20',
      totalDurationDays: 135,
      stages: [
        {
          stage: 'Sowing & Crown Root Initiation (CRI)',
          dayRange: 'Day 0 - 25',
          irrigation: 'Critical: 1st irrigation at 21 days (CRI stage) is essential for yield.',
          fertilizer: 'Basal: 50 kg DAP + 25 kg Urea + 20 kg Potash per acre.',
          pestCare: 'Treat seed with Trichoderma viride (4g/kg) against loose smut.',
        },
        {
          stage: 'Tillering & Jointing',
          dayRange: 'Day 30 - 60',
          irrigation: '2nd irrigation at active tillering (40-45 days).',
          fertilizer: 'Top dress with Urea (35 kg/acre) before or immediately after 2nd irrigation.',
          pestCare: 'Inspect for yellow rust (Puccinia striiformis) stripes on flag leaves.',
        },
        {
          stage: 'Booting & Heading (Ear emergence)',
          dayRange: 'Day 65 - 85',
          irrigation: '3rd irrigation at flowering. Avoid during heavy winds to prevent lodging.',
          fertilizer: 'Foliar spray of 13:0:45 (Potassium Nitrate) @ 1% to boost grain count.',
          pestCare: 'Watch for powdery mildew and aphid colonies in cloudy weather.',
        },
        {
          stage: 'Grain Filling (Milking & Dough)',
          dayRange: 'Day 90 - 115',
          irrigation: 'Light irrigation at milk stage; ensure adequate soil moisture to prevent terminal heat shriveling.',
          fertilizer: 'No chemical inputs.',
          pestCare: 'Inspect for stink bugs and armyworms on spikelets.',
        },
        {
          stage: 'Physiological Maturity & Harvest',
          dayRange: 'Day 120 - 135',
          irrigation: 'Stop all irrigation 14 days before harvest.',
          fertilizer: 'None.',
          pestCare: 'Harvest when grain moisture drops below 12-14% for safe storage.',
        },
      ],
    },
    {
      crop: 'Paddy / Rice (धान)',
      hindiName: 'धान',
      season: 'Kharif',
      sowingWindow: 'Nursery: May 20 - June 15 / Transplanting: June 20 - July 15',
      harvestWindow: 'Oct 15 - Nov 20',
      totalDurationDays: 140,
      stages: [
        {
          stage: 'Nursery & Seedling Raising',
          dayRange: 'Day 0 - 25',
          irrigation: 'Keep seedbed saturated without submerging small seedlings.',
          fertilizer: '10 kg DAP per 10 cent nursery area.',
          pestCare: 'Carbofuran or neem cake treatment against root nematodes.',
        },
        {
          stage: 'Transplanting & Early Tillering',
          dayRange: 'Day 25 - 55',
          irrigation: 'Maintain 2-3 cm shallow water depth during establishment.',
          fertilizer: 'Basal NPK (50 kg DAP + 30 kg Potash + 25 kg Zinc Sulphate).',
          pestCare: 'Pheromone traps for yellow stem borer (Scirpophaga incertulas).',
        },
        {
          stage: 'Panicle Initiation & Booting',
          dayRange: 'Day 60 - 90',
          irrigation: 'Critical: Maintain 5 cm water depth. Moisture stress at booting causes sterile spikelets.',
          fertilizer: 'Second split of Urea (30 kg/acre) at panicle initiation.',
          pestCare: 'Check for Bacterial Leaf Blight and sheath blight lesions.',
        },
        {
          stage: 'Flowering & Grain Filling',
          dayRange: 'Day 95 - 120',
          irrigation: 'Alternate wetting and drying (AWD) until dough stage.',
          fertilizer: 'Foliar spray of soluble Potassium to increase grain weight.',
          pestCare: 'Monitor for Gundhi bug puncturing developing grains in morning hours.',
        },
        {
          stage: 'Ripening & Harvesting',
          dayRange: 'Day 125 - 140',
          irrigation: 'Drain all standing water 10 days before harvest.',
          fertilizer: 'None.',
          pestCare: 'Combine harvest when 80% grains turn golden straw color.',
        },
      ],
    },
    {
      crop: 'Mustard / Rapeseed (सरसों)',
      hindiName: 'सरसों',
      season: 'Rabi',
      sowingWindow: 'Oct 1 - Oct 20',
      harvestWindow: 'Feb 15 - March 10',
      totalDurationDays: 125,
      stages: [
        {
          stage: 'Sowing & Germination',
          dayRange: 'Day 0 - 15',
          irrigation: 'Pre-sowing irrigation (rauni) is critical.',
          fertilizer: 'Basal dose with Sulphur (20 kg/acre elemental sulphur) to enhance oil content.',
          pestCare: 'Seed treatment with Imidacloprid against mustard sawfly.',
        },
        {
          stage: 'Vegetative & Pre-Flowering',
          dayRange: 'Day 20 - 45',
          irrigation: '1st irrigation at 30 days after sowing.',
          fertilizer: 'Top dressing with Urea (30 kg/acre).',
          pestCare: 'Check for downy mildew and white rust spots on leaves.',
        },
        {
          stage: 'Flowering & Pod Formation (Siliqua)',
          dayRange: 'Day 50 - 85',
          irrigation: '2nd irrigation at pod formation stage.',
          fertilizer: 'Foliar spray of Boron (1g/L) for pod development.',
          pestCare: 'High vigilance for mustard aphid (Lipaphis erysimi); spray neem oil if threshold >20 aphids/plant.',
        },
        {
          stage: 'Pod Maturity & Harvesting',
          dayRange: 'Day 90 - 125',
          irrigation: 'No irrigation during pod drying.',
          fertilizer: 'None.',
          pestCare: 'Harvest in early morning hours to prevent pod shattering losses.',
        },
      ],
    },
    {
      crop: 'Tomato (टमाटर)',
      hindiName: 'टमाटर',
      season: 'Rabi',
      sowingWindow: 'Transplanting: Oct 15 - Nov 15 / Spring: Jan 15 - Feb 15',
      harvestWindow: 'Multiple pickings from Day 75 - 130',
      totalDurationDays: 130,
      stages: [
        {
          stage: 'Transplanting & Root Establishment',
          dayRange: 'Day 0 - 20',
          irrigation: 'Light daily drip irrigation until saplings establish.',
          fertilizer: 'Basal FYM (5 tonnes) + NPK 12:32:16 (50 kg/acre).',
          pestCare: 'Drenching with Trichoderma against damping off.',
        },
        {
          stage: 'Vegetative Growth & Trellising',
          dayRange: 'Day 25 - 45',
          irrigation: 'Drip irrigation every 2 days; avoid foliar wetting.',
          fertilizer: 'Water soluble 19:19:19 via fertigation.',
          pestCare: 'Yellow sticky traps for whiteflies transmitting leaf curl virus.',
        },
        {
          stage: 'Flowering & Fruit Set',
          dayRange: 'Day 50 - 75',
          irrigation: 'Even moisture; sudden watering changes trigger blossom end rot.',
          fertilizer: 'Calcium Nitrate (5 kg/acre) + Micronutrient spray.',
          pestCare: 'Inspect for Early Blight (Alternaria solani) concentric leaf rings.',
        },
        {
          stage: 'Fruit Maturity & Continuous Harvesting',
          dayRange: 'Day 80 - 130',
          irrigation: 'Regular drip intervals according to ET₀ advisory.',
          fertilizer: 'Potassium Nitrate (13:0:45) fertigation to improve fruit firming.',
          pestCare: 'Pheromone traps for tomato fruit borer (Helicoverpa armigera).',
        },
      ],
    },
  ],
};

const COMMON_COMMODITIES_MSP = [
  { name: 'Wheat (गेहूं)', msp: '₹2,425 / quintal', hike: '+₹150 (6.6%)', category: 'Rabi', notifiedBy: 'CACP, Govt of India' },
  { name: 'Paddy / Rice (धान Common)', msp: '₹2,300 / quintal', hike: '+₹117 (5.4%)', category: 'Kharif', notifiedBy: 'CACP, Govt of India' },
  { name: 'Paddy Grade A (धान ग्रेड-ए)', msp: '₹2,320 / quintal', hike: '+₹117 (5.3%)', category: 'Kharif', notifiedBy: 'CACP, Govt of India' },
  { name: 'Cotton Medium Staple (कपास)', msp: '₹7,121 / quintal', hike: '+₹501 (7.6%)', category: 'Commercial', notifiedBy: 'CACP, Govt of India' },
  { name: 'Mustard & Rapeseed (सरसों)', msp: '₹5,650 / quintal', hike: '+₹300 (5.6%)', category: 'Oilseed', notifiedBy: 'CACP, Govt of India' },
  { name: 'Gram / Chana (चना)', msp: '₹5,440 / quintal', hike: '+₹105 (2.0%)', category: 'Pulses', notifiedBy: 'CACP, Govt of India' },
  { name: 'Soybean Yellow (सोयाबीन)', msp: '₹4,892 / quintal', hike: '+₹292 (6.3%)', category: 'Oilseed', notifiedBy: 'CACP, Govt of India' },
  { name: 'Sugarcane FRP (गन्ना)', msp: '₹340 / quintal', hike: '+₹25 (7.9%)', category: 'Commercial', notifiedBy: 'CCEA Approved' },
];

export const SchemesAndCalendarView: React.FC<SchemesAndCalendarViewProps> = ({
  currentLanguage,
  onAskAboutScheme,
  onAskAboutCropStage,
}) => {
  const [activeTab, setActiveTab] = useState<'schemes' | 'calendar' | 'mandi'>('schemes');
  const [selectedSchemeCategory, setSelectedSchemeCategory] = useState<string>('all');
  const [schemeSearch, setSchemeSearch] = useState('');

  // Crop Calendar state
  const [selectedCropIndex, setSelectedCropIndex] = useState(0);
  const [selectedState, setSelectedState] = useState('Uttar Pradesh');

  const cropList = REGIONAL_CALENDAR.default;
  const currentCrop = cropList[selectedCropIndex] || cropList[0];

  const filteredSchemes = VERIFIED_AGRI_SCHEMES.filter((scheme) => {
    if (selectedSchemeCategory !== 'all' && scheme.category !== selectedSchemeCategory) return false;
    if (schemeSearch) {
      const q = schemeSearch.toLowerCase();
      return (
        scheme.name.toLowerCase().includes(q) ||
        scheme.hindiName.toLowerCase().includes(q) ||
        scheme.summary.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="py-6 sm:py-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Official Government Repositories & Regional Agronomy</span>
              <span className="text-stone-300">·</span>
              <span>Updated 2026</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
              Government Schemes & Regional Crop Calendar
            </h1>
            <p className="text-sm sm:text-base text-stone-600 max-w-3xl">
              Access verified central and state welfare programmes, check MSP benchmark rates, 
              and explore location-tailored crop calendars for timely sowing, irrigation, and harvesting.
            </p>
          </div>

          {/* Sub-tab Switches */}
          <div className="flex items-center space-x-1.5 bg-stone-100 p-1.5 rounded-2xl border border-stone-200 self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab('schemes')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'schemes'
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Building2 className="w-4 h-4 inline mr-1.5" />
              <span>Government Schemes</span>
            </button>

            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'calendar'
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Calendar className="w-4 h-4 inline mr-1.5" />
              <span>Crop Calendar</span>
            </button>

            <button
              onClick={() => setActiveTab('mandi')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'mandi'
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <TrendingUp className="w-4 h-4 inline mr-1.5" />
              <span>Mandi MSP Rates</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: GOVERNMENT SCHEMES */}
      {activeTab === 'schemes' && (
        <div className="space-y-6">
          {/* Search and Category Filters */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search scheme name, eligibility, or benefits (e.g., PM-KISAN, Fasal Bima)..."
                  value={schemeSearch}
                  onChange={(e) => setSchemeSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>

              <select
                value={selectedSchemeCategory}
                onChange={(e) => setSelectedSchemeCategory(e.target.value)}
                className="px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">All Categories</option>
                <option value="Direct Income">Direct Income</option>
                <option value="Insurance">Insurance</option>
                <option value="Soil & Inputs">Soil & Inputs</option>
                <option value="Market & Credit">Market & Credit</option>
                <option value="Solar & Irrigation">Solar & Irrigation</option>
              </select>
            </div>
          </div>

          {/* Scheme Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-600 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                        {scheme.category}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-stone-900 mt-0.5">
                        {scheme.name}
                      </h2>
                      <p className="text-xs font-semibold text-emerald-700">
                        {scheme.hindiName}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {scheme.summary}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-stone-100 text-xs">
                    <div>
                      <span className="font-bold text-stone-900">Key Benefits: </span>
                      <span className="text-stone-700">{scheme.benefits}</span>
                    </div>
                    <div>
                      <span className="font-bold text-stone-900">Eligibility: </span>
                      <span className="text-stone-700">{scheme.eligibility}</span>
                    </div>
                    <div>
                      <span className="font-bold text-stone-900">Application Process: </span>
                      <span className="text-stone-700">{scheme.howToApply}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <a
                    href={scheme.officialPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-800 hover:text-emerald-950 flex items-center space-x-1"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => onAskAboutScheme(scheme.name)}
                    className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold rounded-xl border border-emerald-200 transition-all flex items-center space-x-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Ask AI About Scheme</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: REGIONAL CROP CALENDAR */}
      {activeTab === 'calendar' && (
        <div className="space-y-6">
          {/* Selectors Card */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-stone-900 flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>Configure Crop & Region</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700">Select Crop</label>
                <select
                  value={selectedCropIndex}
                  onChange={(e) => setSelectedCropIndex(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                >
                  {cropList.map((c, idx) => (
                    <option key={idx} value={idx}>
                      {c.crop} ({c.season})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700">Select Agricultural State</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                >
                  {[
                    'Uttar Pradesh',
                    'Punjab',
                    'Haryana',
                    'Bihar',
                    'Madhya Pradesh',
                    'Rajasthan',
                    'Maharashtra',
                    'Gujarat',
                    'West Bengal',
                    'Andhra Pradesh',
                    'Telangana',
                    'Tamil Nadu',
                    'Karnataka',
                  ].map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Summary Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80 text-xs">
                <span className="text-stone-500 block">Optimal Sowing Window</span>
                <span className="font-bold text-stone-900">{currentCrop.sowingWindow}</span>
              </div>
              <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80 text-xs">
                <span className="text-stone-500 block">Harvest Window</span>
                <span className="font-bold text-stone-900">{currentCrop.harvestWindow}</span>
              </div>
              <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80 text-xs">
                <span className="text-stone-500 block">Estimated Maturity</span>
                <span className="font-bold text-stone-900">{currentCrop.totalDurationDays} Days</span>
              </div>
            </div>
          </div>

          {/* Growth Stages Timeline */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-stone-900">
              Crop Growth Stages, Critical Irrigation & Nutrition ({selectedState})
            </h3>

            <div className="space-y-4">
              {currentCrop.stages.map((stg, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-stone-900">
                          {stg.stage}
                        </h4>
                        <span className="text-xs font-semibold text-emerald-800">
                          {stg.dayRange}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        onAskAboutCropStage(
                          `In ${selectedState}, my ${currentCrop.crop} is currently at ${stg.stage} (${stg.dayRange}). What specific irrigation, fertilizer, and pest management steps should I follow right now in ${currentLanguage.name}?`
                        )
                      }
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer self-start sm:self-auto"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Ask AI About This Stage</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
                    <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-1">
                      <span className="font-bold text-sky-950 flex items-center space-x-1">
                        <Droplets className="w-3.5 h-3.5 text-sky-700" />
                        <span>Irrigation Advisory</span>
                      </span>
                      <p className="text-sky-900 leading-relaxed">{stg.irrigation}</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100 space-y-1">
                      <span className="font-bold text-amber-950 flex items-center space-x-1">
                        <Sprout className="w-3.5 h-3.5 text-amber-700" />
                        <span>Fertilizer Timing & Dose</span>
                      </span>
                      <p className="text-amber-900 leading-relaxed">{stg.fertilizer}</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
                      <span className="font-bold text-stone-950 flex items-center space-x-1">
                        <ShieldAlert className="w-3.5 h-3.5 text-stone-700" />
                        <span>Pest & Disease Vigilance</span>
                      </span>
                      <p className="text-stone-800 leading-relaxed">{stg.pestCare}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: MANDI MSP BENCHMARKS */}
      {activeTab === 'mandi' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
              Government Commission for Agricultural Costs & Prices (CACP)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">
              Notified Minimum Support Price (MSP) Rates
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Official MSP benchmark rates guaranteed by the Government of India for the current marketing season.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500 font-bold uppercase text-[11px]">
                  <th className="py-3 px-3">Commodity Crop</th>
                  <th className="py-3 px-3">Season / Category</th>
                  <th className="py-3 px-3">Notified MSP</th>
                  <th className="py-3 px-3">Increase from Previous Year</th>
                  <th className="py-3 px-3">Official Authority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {COMMON_COMMODITIES_MSP.map((item, idx) => (
                  <tr key={idx} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-3 font-bold text-stone-900">{item.name}</td>
                    <td className="py-3.5 px-3 text-stone-600">{item.category}</td>
                    <td className="py-3.5 px-3 font-black text-emerald-800">{item.msp}</td>
                    <td className="py-3.5 px-3 font-semibold text-emerald-700">{item.hike}</td>
                    <td className="py-3.5 px-3 text-stone-500 text-xs">{item.notifiedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-stone-500 italic pt-2 border-t border-stone-100">
            Source: CACP (cacp.dacnet.nic.in) & Department of Agriculture and Farmers Welfare, GoI. 
            Rates are updated in accordance with Union Cabinet MSP notifications.
          </p>
        </div>
      )}
    </div>
  );
};
