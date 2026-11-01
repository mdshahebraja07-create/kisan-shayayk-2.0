/**
 * Kisan Sahayak AI - Verified Agricultural Knowledge Base (RAG)
 * Grounded in ICAR (Indian Council of Agricultural Research),
 * Krishi Vigyan Kendra (KVK) advisories, and State Agricultural Universities (PAU, TNAU, IARI).
 */

export interface AgriKnowledgeItem {
  id: string;
  category: 'crop_disease' | 'pest_management' | 'nutrient_deficiency' | 'irrigation' | 'government_scheme' | 'organic_farming' | 'livestock';
  crop: string;
  keywords: string[];
  scientificName?: string;
  symptoms: string[];
  diagnosticQuestions: string[];
  probableCauses: string[];
  immediatePrecautions: string[];
  verifiedRemedies: {
    cultural: string[];
    biological: string[];
    chemicalWithSafety: string[];
  };
  explanationWhy: string;
  icarSource: string;
}

export const VERIFIED_AGRI_KNOWLEDGE: AgriKnowledgeItem[] = [
  // 1. Rice - Yellowing / Chlorosis
  {
    id: 'rice-yellowing-chlorosis',
    category: 'nutrient_deficiency',
    crop: 'Rice (धान / चावल)',
    keywords: ['rice', 'paddy', 'dhan', 'yellow', 'yellowing', 'chlorosis', 'pale', 'पीला', 'পিল'],
    symptoms: [
      'Older lower leaves turning uniformly pale yellow starting from the leaf tips along the midrib.',
      'Stunted tillering and reduced plant height.',
      'If interveinal (green veins, yellow tissue): likely Zinc or Iron deficiency, especially in alkali or flooded soils.'
    ],
    diagnosticQuestions: [
      'Is the yellowing appearing first on the older bottom leaves or on the newly emerging top leaves?',
      'Are the leaves turning completely uniform yellow, or do you notice green veins with yellow patches in between (interveinal)?',
      'How many days old is your paddy crop, and is there currently continuous standing water or waterlogged stagnant conditions in the field?'
    ],
    probableCauses: [
      'Nitrogen deficiency (causes older leaf yellowing as mobile nitrogen translocates to new growth).',
      'Zinc deficiency (Khaira disease) common in submerged calcarious soils.',
      'Root suffocation / sulfide toxicity due to stagnant un-aerated standing water.',
      'Early Bacterial Leaf Blight or Rice Tungro Virus (if accompanied by leaf twisting and orange-yellow tint).'
    ],
    immediatePrecautions: [
      'Drain standing stagnant water for 2-3 days to aerate the root zone (intermittent drying).',
      'Avoid broadcasting additional un-coated urea into flooded stagnant water which leads to denitrification and root burn.'
    ],
    verifiedRemedies: {
      cultural: [
        'Drain excess water and practice alternate wetting and drying (AWD).',
        'Top-dress balanced Nitrogen in 3 splits (basal, active tillering, and panicle initiation).'
      ],
      biological: [
        'Apply Azospirillum / Blue Green Algae (BGA) bio-fertilizer @ 10 kg/ha mixed with 50 kg farmyard manure.',
        'Foliar spray of 1% Cow Urine solution or Panchagavya (3%) for vegetative boost.'
      ],
      chemicalWithSafety: [
        'For Nitrogen deficiency: Apply split dose of Neem-coated Urea @ 20-25 kg/acre followed by light irrigation.',
        'For Zinc deficiency (Khaira): Foliar spray of Zinc Sulphate (heptahydrate 21%) @ 5g + 2.5g slaked lime per liter of water. Always wear protective glasses and spray during calm morning hours.'
      ]
    },
    explanationWhy: 'Nitrogen is highly mobile within the plant. When soil nitrogen is low or roots cannot breathe due to stagnant water, the plant pulls nitrogen from older lower leaves to support new growth, making lower leaves turn yellow first. Supplying balanced nitrogen and aerating the soil directly restores chlorophyll synthesis.',
    icarSource: 'ICAR-National Rice Research Institute (NRRI) & PAU Package of Practices'
  },

  // 2. Wheat - Stripe Rust (Yellow Rust)
  {
    id: 'wheat-yellow-rust',
    category: 'crop_disease',
    crop: 'Wheat (गेहूं)',
    keywords: ['wheat', 'gehun', 'rust', 'yellow rust', 'stripe rust', 'ratua', 'पीला रतुआ', 'হলুদ মরিচা'],
    scientificName: 'Puccinia striiformis f. sp. tritici',
    symptoms: [
      'Bright yellow powdery pustules arranged in distinct parallel stripes/lines along the leaf blades.',
      'Yellow powder easily rubs off onto fingers or white cloth.',
      'Drying and necrosis of leaves in severe outbreaks, causing shriveled grains.'
    ],
    diagnosticQuestions: [
      'If you gently rub the yellow streaks with your fingers or a clean cloth, does bright yellow powder come off onto your skin?',
      'Are the yellow pustules arranged in parallel lines along the length of the wheat leaves?',
      'Has the weather in your area been cloudy, cool (10-20°C), and humid with morning dew or light winter rain?'
    ],
    probableCauses: [
      'Airborne fungal spores of Puccinia striiformis thriving in cool, damp, foggy winter climates of Northern and North-Western India.',
      'Cultivation of susceptible varieties without seed treatment.'
    ],
    immediatePrecautions: [
      'Immediately isolate affected patches and avoid walking from diseased fields to healthy fields to limit spore dispersal.',
      'Stop excessive top-dressing of Urea immediately, as high vegetative nitrogen makes leaf tissue succulent and vulnerable to fungal penetration.'
    ],
    verifiedRemedies: {
      cultural: [
        'Plant resistant recommended wheat varieties (such as PBW 725, HD 3086, DBW 187, DBW 222).',
        'Maintain proper row spacing for aeration and sunlight penetration.'
      ],
      biological: [
        'Spray Trichoderma harzianum @ 5g/L as a preventative biocontrol in early season.',
        'Foliar spray of 5% Neem Seed Kernel Extract (NSKE).'
      ],
      chemicalWithSafety: [
        'On first notice of yellow pustules: Spray Propiconazole 25% EC (Tilt) @ 1 ml/liter of water (200 ml in 200 liters water per acre) or Tebuconazole 25.9% EC @ 1 ml/liter.',
        'SAFETY MANDATE: Always wear protective rubber gloves, face mask, and eye protection. Spray during clear morning hours when dew has evaporated. Never spray against the wind.'
      ]
    },
    explanationWhy: 'Yellow rust fungus feeds on living wheat leaf tissue, hijacking nutrients and rupturing the epidermis. Fungicides like Propiconazole inhibit ergosterol biosynthesis in the fungal cell membrane, halting spore germination and arresting stripe development within 48-72 hours.',
    icarSource: 'ICAR-Indian Institute of Wheat and Barley Research (IIWBR), Karnal'
  },

  // 3. Cotton - Pink Bollworm & Whitefly
  {
    id: 'cotton-pests',
    category: 'pest_management',
    crop: 'Cotton (कपास)',
    keywords: ['cotton', 'kapas', 'bollworm', 'pink bollworm', 'whitefly', 'chitti makhi', 'गुलाबी सुंडी', 'सफेद मक्खी'],
    scientificName: 'Pectinophora gossypiella & Bemisia tabaci',
    symptoms: [
      'Rosetted flowers that fail to open fully.',
      'Premature dropping of squares and young bolls with tiny bore-holes plugged with excreta.',
      'Whiteflies on undersides of leaves, sooty black mould, and upward curling of leaves.'
    ],
    diagnosticQuestions: [
      'Are the cotton flowers showing a "rosetted" appearance (petals twisted and tied together with silk)?',
      'When you cut open a freshly dropped green boll, do you see a small pinkish larva feeding on the developing seeds?',
      'Are tiny white insects fluttering from the undersides of leaves when you shake the branch?'
    ],
    probableCauses: [
      'Pink bollworm larvae entering green bolls within 24-48 hours of hatching, remaining protected inside.',
      'Whitefly proliferation during dry, hot weather spells.'
    ],
    immediatePrecautions: [
      'Install 4-5 pheromone traps (Pecti-Lure) per acre at crop canopy height to monitor adult moth activity.',
      'Destroy rosetted flowers and fallen dropped bolls to break the pest cycle.'
    ],
    verifiedRemedies: {
      cultural: [
        'Maintain clean cultivation; avoid ratoon cotton or stacking dry cotton stalks near fields.',
        'Plant border rows of maize, sorghum, or pearl millet to encourage natural predators (ladybird beetles, chrysoperla).'
      ],
      biological: [
        'Release Trichogramma bactrae egg parasitoids @ 60,000/acre at weekly intervals.',
        'Spray Neem Oil (Azadirachtin 1500 ppm) @ 5 ml/liter water at square initiation stage.'
      ],
      chemicalWithSafety: [
        'If ETL crossed (>8 moths/trap/night for 3 days or 10% damaged bolls): Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.',
        'For Whitefly: Spray Pyriproxyfen 10% EC @ 2 ml/L or Diafenthiuron 50% WP @ 1.2 g/L.',
        'SAFETY MANDATE: Strictly follow pre-harvest intervals (PHI). Use full protective gear; do not spray during bee foraging hours.'
      ]
    },
    explanationWhy: 'Pink bollworm larvae burrow into green bolls where external sprays cannot touch them. Timely pheromone trapping and targeting early-instar larvae before boll entry is the only effective defense. Biological parasitoids destroy pest eggs before hatching.',
    icarSource: 'ICAR-Central Institute for Cotton Research (CICR), Nagpur'
  },

  // 4. Tomato & Chili - Leaf Curl & Blight
  {
    id: 'solanaceous-leaf-curl',
    category: 'crop_disease',
    crop: 'Tomato & Chili (टमाटर और मिर्च)',
    keywords: ['tomato', 'chili', 'mirch', 'tamatar', 'leaf curl', 'curling', 'churda murda', 'पर्ण कुंचन', 'পাতা কোঁকড়ানো'],
    scientificName: 'Tomato Leaf Curl Virus (ToLCV) & Chili Leaf Curl Virus (transmitted by Bemisia tabaci)',
    symptoms: [
      'Upward or downward curling, crinkling, and puckering of leaves.',
      'Leaves become thick, brittle, and leathery with stunted plant growth.',
      'Flower drop and poor fruit setting; fruits remain small and deformed.'
    ],
    diagnosticQuestions: [
      'Are the leaves curling upward (like a cup) or downward, and do they feel stiff or leathery to the touch?',
      'Is the curling accompanied by tiny white insects fluttering under the leaves, or yellow discolored veins?',
      'How old are the seedlings, and were they treated or protected with nursery nets before transplanting?'
    ],
    probableCauses: [
      'Begomovirus transmitted by Whitefly (Bemisia tabaci). The virus cannot be cured once inside the plant tissue; vector control and prevention is key.',
      'Thrips or Mite infestation (downward curling with boat-shaped leaves is typically mite damage).'
    ],
    immediatePrecautions: [
      'Rogue out (uproot) severely stunted, virus-infected plants early and bury them deep to prevent whiteflies from spreading virus to healthy plants.',
      'Install yellow sticky traps (15-20 per acre) at 1 foot above canopy to trap whitefly vectors.'
    ],
    verifiedRemedies: {
      cultural: [
        'Raise seedlings under 40-mesh insect-proof nylon nets in the nursery.',
        'Plant barrier crops of maize or pearl millet (3-4 rows) around the vegetable plot.'
      ],
      biological: [
        'Spray Neem Oil (Azadirachtin 10,000 ppm) @ 2 ml/L water every 10 days.',
        'Foliar spray of Sour Buttermilk (chhaas) @ 50 ml/L or Dashaparni ark.'
      ],
      chemicalWithSafety: [
        'For Whitefly vector control: Spray Acetamiprid 20% SP @ 0.3 g/L or Spiromesifen 22.9% SC @ 1 ml/L (especially effective if mites are also present).',
        'SAFETY MANDATE: Strictly adhere to a 5-7 day waiting period before harvesting ripe tomatoes/chilies. Always wear PPE.'
      ]
    },
    explanationWhy: 'Leaf curl is a viral systemic infection. Once the virus enters the plant vascular system, chemical fungicides have no effect. Managing the whitefly vector and removing early infected source plants stops the epidemic from destroying the entire field.',
    icarSource: 'ICAR-Indian Institute of Horticultural Research (IIHR), Bengaluru'
  },

  // 5. Mustard / Rapeseed - Aphids (Mahoo)
  {
    id: 'mustard-aphids',
    category: 'pest_management',
    crop: 'Mustard (सरसों / राई)',
    keywords: ['mustard', 'sarson', 'aphid', 'mahoo', 'chepa', 'माहू', 'चेपा', 'জাব পোকা'],
    scientificName: 'Lipaphis erysimi',
    symptoms: [
      'Dense colonies of tiny green, yellow, or grey soft-bodied insects clustering on tender shoots, inflorescence, and pods.',
      'Sticky honeydew excretion leading to black sooty mould.',
      'Curling of inflorescence, poor pod formation, and shriveled oil-deficient seeds.'
    ],
    diagnosticQuestions: [
      'Do you see dense clusters of small soft insects covering the top 10 cm of the flowering twigs or pods?',
      'Is there sticky liquid or black powdery mould on the plant surface?',
      'Has the weather been cloudy, moist, and cool over the past 4-5 days?'
    ],
    probableCauses: [
      'Aphid proliferation triggered by cloudy, humid weather and late sowing of mustard.'
    ],
    immediatePrecautions: [
      'Clip and destroy heavily infested initial twigs before aphids spread across the field.',
      'Conserve natural predators like Ladybird beetles (Coccinella septempunctata) and Syrphid flies.'
    ],
    verifiedRemedies: {
      cultural: [
        'Practice timely sowing (between 10th to 25th October in Northern India) to escape peak aphid population.',
        'Avoid excessive nitrogenous fertilization.'
      ],
      biological: [
        'Spray Verticillium lecanii entomopathogenic fungi @ 5g/L during humid evenings.',
        'Spray 5% Neem Seed Kernel Extract (NSKE) or Neem oil 1500 ppm @ 5 ml/L.'
      ],
      chemicalWithSafety: [
        'If aphid index exceeds ETL (20% infested plants or 1.5-2 cm twig coverage): Spray Dimethoate 30% EC @ 1.5 ml/L or Thiamethoxam 25% WG @ 0.2 g/L.',
        'SAFETY MANDATE: Spray in the late afternoon (after 3 PM) to avoid killing honeybees essential for mustard cross-pollination.'
      ]
    },
    explanationWhy: 'Aphids multiply rapidly through parthenogenesis in cloudy weather and suck phloem sap, draining vital sugars. Spraying in late afternoon protects honeybees which are the primary pollinators responsible for 20-30% of mustard seed yield.',
    icarSource: 'ICAR-Directorate of Rapeseed-Mustard Research (DRMR), Bharatpur'
  },

  // 6. Soil Health & Balanced Fertilizer Management
  {
    id: 'soil-health-npk',
    category: 'nutrient_deficiency',
    crop: 'All Crops (General Soil Health & Fertility)',
    keywords: ['soil', 'fertilizer', 'npk', 'urea', 'dap', 'khad', 'mitti', 'यूरिया', 'खाद', 'मिट्टी', 'মাটি'],
    symptoms: [
      'General decline in crop response to urea.',
      'Soil compaction, hardpan formation, crusting, and poor water infiltration.',
      'Micronutrient hunger signs (pale leaves, stunted roots, delayed maturity).'
    ],
    diagnosticQuestions: [
      'Have you conducted a Soil Health Card test for your field in the last 2-3 years?',
      'What quantity of Urea, DAP, or MOP do you typically apply per acre for this crop?',
      'Do you incorporate Farm Yard Manure (gobar ki khad), compost, or green manuring (Dhaincha/Sunhemp) into the soil?'
    ],
    probableCauses: [
      'Imbalanced excessive use of Urea without phosphorus, potassium, zinc, or organic carbon.',
      'Depleted soil organic carbon (<0.5%) impairing beneficial microbial life.'
    ],
    immediatePrecautions: [
      'Do not apply more than 1 bag of urea in a single dressing. Always split nitrogen applications.',
      'Always use Neem Coated Urea (NCU) to prevent nitrate leaching into groundwater.'
    ],
    verifiedRemedies: {
      cultural: [
        'Incorporate 5 tonnes of well-rotted FYM or 2 tonnes of vermicompost per acre before final ploughing.',
        'Practice green manuring with Sesbania (Dhaincha) ploughed back at 45-50 days before the Kharif crop.'
      ],
      biological: [
        'Seed treatment with Rhizobium culture (for pulses) and Azotobacter / PSB (Phosphorus Solubilizing Bacteria) @ 250g per 10 kg seed.',
        'Apply 200 liters of Jeevamrut per acre with irrigation water once a month.'
      ],
      chemicalWithSafety: [
        'Follow Soil Health Card recommendations: Ideal standard ratio is N:P:K 4:2:1.',
        'For alkaline/saline soils: Apply Agricultural Gypsum based on soil test to displace excess sodium.',
        'SAFETY MANDATE: Store fertilizers in dry, elevated sheds away from animal feed and drinking water sources.'
      ]
    },
    explanationWhy: 'Excessive nitrogen without organic matter degrades soil structure, acidifies the root zone, and makes plants overly succulent and prone to fungal blights. Organic carbon acts as a sponge, retaining moisture and holding nutrients in the root zone.',
    icarSource: 'ICAR-Indian Institute of Soil Science (IISS), Bhopal & Soil Health Card Scheme'
  },

  // 7. Government Schemes
  {
    id: 'govt-schemes-icar',
    category: 'government_scheme',
    crop: 'All Crops (Government Support & Subsidies)',
    keywords: ['scheme', 'yojana', 'pm kisan', 'pmfby', 'kcc', 'subsidy', 'योजना', 'पीएम किसान', 'বীমা'],
    symptoms: [
      'Farmer seeking financial aid, crop damage compensation, low-interest credit, or solar pump subsidies.'
    ],
    diagnosticQuestions: [
      'Which specific government support are you looking for: direct income (PM-KISAN), crop insurance (PMFBY), or credit (KCC)?',
      'Is your Aadhaar number linked with your bank account, and is e-KYC completed on the PM-KISAN portal?'
    ],
    probableCauses: ['Incomplete e-KYC or land record matching preventing scheme disbursement.'],
    immediatePrecautions: [
      'Never pay unverified agents for government scheme registrations. Official services are free or have nominal CSC fees (₹15).'
    ],
    verifiedRemedies: {
      cultural: [
        'PM-KISAN Samman Nidhi: ₹6,000 annually in three equal installments of ₹2,000 directly via DBT. Requires Aadhaar linking, land seeding, and active bank account.',
        'Pradhan Mantri Fasal Bima Yojana (PMFBY): Comprehensive risk insurance from pre-sowing to post-harvest. Premium: Kharif 2%, Rabi 1.5%, Commercial/Horticulture 5%. Intimate crop loss within 72 hours via Crop Insurance App or toll-free 14447.',
        'Kisan Credit Card (KCC): Concessional institutional credit up to ₹3 lakh at 4% effective interest rate (with 3% prompt repayment incentive).'
      ],
      biological: ['Paramparagat Krishi Vikas Yojana (PKVY) provides ₹50,000/ha for organic cluster formation and certification.'],
      chemicalWithSafety: ['Sub-Mission on Agricultural Mechanization (SMAM): 40-50% subsidy on tractors, rotavators, laser land levelers, and sprayers via agrimachinery.nic.in.']
    },
    explanationWhy: 'Government schemes are designed to de-risk agriculture and provide timely liquidity for seeds, fertilizers, and equipment before sowing seasons.',
    icarSource: 'Ministry of Agriculture & Farmers Welfare, Government of India (agricoop.nic.in)'
  }
];

/**
 * Intelligent RAG Semantic-Keyword Search
 */
export function searchAgriKnowledge(query: string, cropHint?: string): AgriKnowledgeItem[] {
  const q = (query || '').toLowerCase();
  const crop = (cropHint || '').toLowerCase();

  const scored = VERIFIED_AGRI_KNOWLEDGE.map((item) => {
    let score = 0;

    // Crop match
    if (crop && item.crop.toLowerCase().includes(crop)) {
      score += 5;
    }

    // Keyword matches
    item.keywords.forEach((kw) => {
      if (q.includes(kw.toLowerCase())) {
        score += 3;
      }
    });

    // Symptoms match
    item.symptoms.forEach((sym) => {
      if (q.split(' ').some((word) => word.length > 3 && sym.toLowerCase().includes(word))) {
        score += 1;
      }
    });

    return { item, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.item);
}
