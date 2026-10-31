import { SupportTicket } from '../types/ticket';
import { AgriWeatherData } from '../types/weather';

export interface OfflineAdvisoryRecord {
  id: string;
  category: 'pest' | 'disease' | 'fertilizer' | 'irrigation' | 'weather_alert' | 'scheme' | 'general';
  title: string;
  keywords: string[];
  summary: string;
  symptoms: string[];
  immediateSteps: string[];
  safeInterventions: string[];
  icarGuideline: string;
}

export const OFFLINE_EXPERT_ADVISORIES: OfflineAdvisoryRecord[] = [
  {
    id: 'yellow-leaves-chlorosis',
    category: 'disease',
    title: 'Yellowing Leaves (Chlorosis & Nitrogen Deficiency)',
    keywords: ['yellow', 'leaves', 'turning yellow', 'pale', 'chlorosis', 'पीला', 'पत्ते', 'হলুদ'],
    summary: 'Yellowing on older/lower leaves usually indicates mobile nutrient deficiency (Nitrogen) or waterlogging. Yellowing on newer leaves indicates Iron or Zinc deficiency.',
    symptoms: [
      'Lower leaves turn pale green, then yellow starting from tip along midrib.',
      'Stunted vegetative growth and poor tillering.',
      'Interveinal chlorosis (green veins with yellow tissue in between) if Zinc/Iron deficient.'
    ],
    immediateSteps: [
      '1. Verify soil aeration: Ensure excess standing irrigation water drains immediately.',
      '2. If lower leaves yellow: Apply split dose of Nitrogen (Urea @ 20-25 kg/acre) with light irrigation.',
      '3. If new leaves yellow (micro-nutrient): Foliar spray of Zinc Sulphate (0.5% + 0.25% lime) or Ferrous Sulphate (0.5%).',
      '4. Avoid excess urea during cloudy/rainy days to prevent fungal blast.'
    ],
    safeInterventions: [
      'Neem-coated urea in 3 split stages (basal, tillering, panicle initiation).',
      'Foliar spray of 19:19:19 (NPK) @ 5g/liter water for immediate recovery.'
    ],
    icarGuideline: 'ICAR-CRRI Advisory: Chlorosis must be addressed with balanced macro and micronutrients. Never spray chemical nitrogen during noon heat.'
  },
  {
    id: 'pest-fall-armyworm-bollworm',
    category: 'pest',
    title: 'Fall Armyworm & Caterpillar Pest Management',
    keywords: ['pest', 'caterpillar', 'fall armyworm', 'bollworm', 'keeda', 'कीट', 'इल्ली', 'পোকা'],
    summary: 'Voracious larvae defoliating whorls of maize, sorghum, cotton, and vegetables. Window-pane feeding marks and sawdust-like frass inside leaf whorls.',
    symptoms: [
      'Pinholes and elongated windowed feeding spots on young foliage.',
      'Abundant moist sawdust-like fecal frass in the central plant whorl.',
      'Severe defoliation leaving only the skeletonized midribs.'
    ],
    immediateSteps: [
      '1. Handpick and destroy egg masses and early-stage gregarious caterpillars in the morning.',
      '2. Install 5 pheromone traps per acre for early monitoring and mass trapping.',
      '3. Apply fine sand mixed with wood ash (9:1 ratio) or neem cake into the leaf whorls.',
      '4. For biological control: Spray Bacillus thuringiensis (Bt) kurstaki @ 2 g/liter or Beauveria bassiana @ 5 g/liter.'
    ],
    safeInterventions: [
      'Neem Oil (Azadirachtin 1500 ppm) @ 5 ml/liter water at first appearance.',
      'For heavy infestation exceeding 10% damaged plants: Chlorantraniliprole 18.5% SC @ 0.4 ml/liter or Emamectin Benzoate 5% SG @ 0.4 g/liter with appropriate protective mask.'
    ],
    icarGuideline: 'ICAR-IIMR Protocol: Whorl application of neem formulation or sand-ash mixture provides safe, cost-effective control in rural areas.'
  },
  {
    id: 'crop-disease-blast-rust',
    category: 'disease',
    title: 'Fungal Blast, Rust & Leaf Blight',
    keywords: ['disease', 'blast', 'rust', 'fungus', 'spots', 'blight', 'रोग', 'झुलसा', 'ब्लास्ट'],
    summary: 'Fungal pathogens spreading rapidly during high humidity (>85%) and temperature between 20-28°C. Spindle-shaped lesions with brown margins or rusty pustules.',
    symptoms: [
      'Rice Blast: Diamond or spindle-shaped lesions with grey center and brownish-red border.',
      'Wheat Rust: Yellow or brownish powdery pustules arranged in parallel stripes on leaf blades.',
      'Tomato Blight: Concentric dark brown rings with target-board pattern on leaves.'
    ],
    immediateSteps: [
      '1. Temporarily pause all top-dressing of chemical Nitrogen/Urea, as high N increases tissue susceptibility.',
      '2. Maintain proper plant spacing to improve canopy ventilation and reduce leaf wetness duration.',
      '3. Collect and burn or deeply bury heavily infected lower leaf trash.',
      '4. If early stage: Spray copper oxychloride 50% WP @ 2.5 g/liter water.'
    ],
    safeInterventions: [
      'Trichoderma harzianum bio-fungicide @ 5-10 g/liter as prophylactic foliar spray.',
      'Tebuconazole 25.9% EC @ 1 ml/liter or Tricyclazole 75% WP @ 0.6 g/liter strictly following the prescribed 21-day pre-harvest interval.'
    ],
    icarGuideline: 'ICAR-IIWBR Karnal: Monitor wheat fields every 3 days during February-March. Report yellow rust hotspots to your nearest KVK.'
  },
  {
    id: 'fertilizer-soil-nutrient',
    category: 'fertilizer',
    title: 'Balanced NPK & Soil Health Management',
    keywords: ['fertilizer', 'dap', 'urea', 'npk', 'potash', 'खाद', 'उर्वरक', 'সার'],
    summary: 'Scientific soil test-based application prevents soil acidification and luxury vegetative growth. Recommended baseline ratio is 4:2:1 (N:P:K).',
    symptoms: [
      'Over-fertilization: Dark green brittle leaves, lodging, high susceptibility to sucking pests (aphids/BPH).',
      'Phosphorus deficiency: Purplish discoloration on stem and leaf veins, stunted root elongation.',
      'Potassium deficiency: Scorching and curling of leaf margins.'
    ],
    immediateSteps: [
      '1. Basal Application: Apply full dose of Phosphorus (DAP/SSP) and Potash (MOP) at the time of sowing/transplanting.',
      '2. Top Dressing: Split Nitrogen (Urea) into 2-3 equal doses matching crop critical stages (tillering, panicle/flowering).',
      '3. Use Neem Coated Urea to retard nitrification and reduce leaching loss by 15-20%.',
      '4. Incorporate 5-8 tonnes of well-decomposed Farm Yard Manure (FYM) per acre to restore organic carbon.'
    ],
    safeInterventions: [
      'Biofertilizers: Seed treatment with Azotobacter/Rhizobium and PSB (Phosphate Solubilizing Bacteria) @ 250 g/10 kg seed.',
      'Vermi-compost @ 1 ton/acre as basal conditioner.'
    ],
    icarGuideline: 'ICAR-IISS Bhopal: Never apply chemical fertilizers on bone-dry soil or immediately before predicted heavy downpours.'
  },
  {
    id: 'weather-irrigation-fao',
    category: 'irrigation',
    title: 'Irrigation Scheduling & Heatwave Protection',
    keywords: ['water', 'irrigation', 'heatwave', 'rain', 'weather', 'सूखा', 'सिंचाई', 'मौसम'],
    summary: 'Adjust water delivery according to crop evapotranspiration (ET₀) and critical growth stages. Protect standing crops during forecasted heatwaves or delayed monsoons.',
    symptoms: [
      'Temporary mid-day wilting followed by leaf rolling and tip burn.',
      'Premature flowering drop or poor grain filling during thermal stress (>36°C).'
    ],
    immediateSteps: [
      '1. Prioritize critical stages: Crown Root Initiation & Flowering in Wheat; Tillering & Panicle in Rice; Silking in Maize.',
      '2. Heatwave alert: Give light and frequent evening irrigations to cool the root microclimate by 2-3°C.',
      '3. Heavy Rain alert: Clean field drainage ditches to avoid waterlogging and root rot.',
      '4. Mulching: Spread 5-7 cm layer of paddy straw or dry grass between crop rows to preserve 30-40% soil moisture.'
    ],
    safeInterventions: [
      'Foliar spray of Potassium Nitrate (13:0:45) @ 1% or Salicylic Acid (100 ppm) to induce heat & drought tolerance.',
      'Drip irrigation operating in morning hours to minimize evaporative loss.'
    ],
    icarGuideline: 'FAO-56 & IMD Agromet: Light frequent irrigation during terminal heat saves up to 18% yield loss in rabi crops.'
  },
  {
    id: 'government-schemes-offline',
    category: 'scheme',
    title: 'Government Agricultural Schemes & Welfare',
    keywords: ['scheme', 'pm-kisan', 'kcc', 'subsidy', 'insurance', 'pmfby', 'योजना', 'सब्सिडी', 'যোজনা'],
    summary: 'Key central and state welfare initiatives empowering Indian farmers with income support, credit, and risk mitigation.',
    symptoms: [],
    immediateSteps: [
      '1. PM-KISAN: ₹6,000/year in three ₹2,000 installments. Required: Aadhaar-seeded bank account, land e-KYC on pmkisan.gov.in.',
      '2. Kisan Credit Card (KCC): Subsidized working capital loan up to ₹3 Lakh @ 4% interest upon prompt repayment.',
      '3. PM Fasal Bima Yojana (PMFBY): Crop insurance against non-preventable natural calamities. Premium: 2% (Kharif), 1.5% (Rabi), 5% (Commercial/Horticultural). Claim within 72 hrs of crop loss on 14447.',
      '4. PM Krishi Sinchayee Yojana: 45-55% subsidy on Drip and Sprinkler irrigation systems.'
    ],
    safeInterventions: [
      'Contact your local Gram Panchayat, Block Agriculture Office, or Common Service Center (CSC) with Aadhaar and Khasra/Khatauni land records.'
    ],
    icarGuideline: 'Ministry of Agriculture & Farmers Welfare: Never pay any agent or middleman for PM-Kisan e-KYC or PMFBY claim registration.'
  }
];

export const EMERGENCY_HELPLINES = [
  {
    title: 'Kisan Call Center (Toll Free)',
    number: '1800-180-1551',
    description: 'Direct agricultural scientist assistance in 22 official Indian languages (6 AM - 10 PM daily).',
    actionText: 'Call 1800-180-1551',
    badge: '22 Languages • Free'
  },
  {
    title: 'PM-Kisan Help Desk',
    number: '155261',
    description: 'Check installment credit status, Aadhaar seeding, and e-KYC verification.',
    actionText: 'Call 155261',
    badge: 'National Helpline'
  },
  {
    title: 'Crop Insurance (PMFBY) Grievance',
    number: '14447',
    description: 'Report localized crop loss due to hail, flood, or unseasonal rain within 72 hours.',
    actionText: 'Call 14447',
    badge: '72hr Claim Window'
  },
  {
    title: 'National Disaster Helpline',
    number: '1070',
    description: 'State emergency management for severe cyclone, flood, and extreme weather alerts.',
    actionText: 'Call 1070',
    badge: '24x7 Emergency'
  }
];

const LOCAL_STORAGE_KEYS = {
  CACHED_TICKETS: 'ks_cached_tickets_v1',
  QUEUED_OFFLINE_TICKETS: 'ks_queued_offline_tickets_v1',
  CACHED_WEATHER: 'ks_cached_weather_v1',
  OFFLINE_NOTES: 'ks_offline_farmer_notes_v1',
};

// --- Storage Utilities ---

export function getCachedTickets(): SupportTicket[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.CACHED_TICKETS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Failed to read cached tickets:', e);
    return [];
  }
}

export function saveCachedTickets(tickets: SupportTicket[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CACHED_TICKETS, JSON.stringify(tickets));
  } catch (e) {
    console.warn('Failed to cache tickets:', e);
  }
}

export function getQueuedOfflineTickets(): SupportTicket[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.QUEUED_OFFLINE_TICKETS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function queueOfflineTicket(ticket: SupportTicket): void {
  try {
    const existing = getQueuedOfflineTickets();
    const updated = [ticket, ...existing.filter((t) => t.id !== ticket.id)];
    localStorage.setItem(LOCAL_STORAGE_KEYS.QUEUED_OFFLINE_TICKETS, JSON.stringify(updated));

    // Also add to cached tickets so the farmer can view it immediately
    const cached = getCachedTickets();
    saveCachedTickets([ticket, ...cached.filter((t) => t.id !== ticket.id)]);
  } catch (e) {
    console.warn('Failed to queue offline ticket:', e);
  }
}

export async function syncQueuedOfflineTickets(): Promise<{ synced: number; remaining: number }> {
  const queued = getQueuedOfflineTickets();
  if (queued.length === 0) return { synced: 0, remaining: 0 };

  const remaining: SupportTicket[] = [];
  let syncedCount = 0;

  for (const ticket of queued) {
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticket),
      });
      if (res.ok) {
        syncedCount++;
      } else {
        remaining.push(ticket);
      }
    } catch (e) {
      remaining.push(ticket);
    }
  }

  localStorage.setItem(LOCAL_STORAGE_KEYS.QUEUED_OFFLINE_TICKETS, JSON.stringify(remaining));
  return { synced: syncedCount, remaining: remaining.length };
}

export function saveCachedWeather(weather: AgriWeatherData): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CACHED_WEATHER, JSON.stringify({
      data: weather,
      savedAt: new Date().toISOString()
    }));
  } catch (e) {
    console.warn('Failed to cache weather:', e);
  }
}

export function getCachedWeather(): { data: AgriWeatherData; savedAt: string } | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.CACHED_WEATHER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

/**
 * Intelligent Offline Matcher
 * Returns verified ICAR expert guidance when farmer is in low/no connectivity areas
 */
export function getOfflineAdvisoryForQuery(query: string, languageName: string): OfflineAdvisoryRecord | null {
  const clean = query.toLowerCase();
  
  // Find record matching highest number of keywords
  let bestMatch: OfflineAdvisoryRecord | null = null;
  let maxScore = 0;

  for (const record of OFFLINE_EXPERT_ADVISORIES) {
    let score = 0;
    for (const kw of record.keywords) {
      if (clean.includes(kw.toLowerCase())) {
        score += 2;
      }
    }
    if (clean.includes(record.category)) {
      score += 1;
    }

    if (score > maxScore) {
      maxScore = score;
      bestMatch = record;
    }
  }

  return bestMatch || OFFLINE_EXPERT_ADVISORIES[0];
}
