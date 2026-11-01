/**
 * Verified ICAR & KVK Agricultural Knowledge Articles Catalog
 * Grounded in Indian Council of Agricultural Research (ICAR) & State Agricultural University Guidelines.
 * Pre-seeded for instant offline field caching.
 */

import { AgriKnowledgeArticle } from '../types/knowledgeArticle';

export const AGRICULTURAL_ARTICLES_CATALOG: AgriKnowledgeArticle[] = [
  // 1. Rice - Yellowing / Chlorosis
  {
    id: 'art-rice-chlorosis',
    title: 'Paddy Foliar Yellowing: Nitrogen Deficiency vs Zinc Khaira Disease',
    nativeTitle: 'धान में पीलापन: नाइट्रोजन की कमी बनाम जिंक खैरा रोग',
    crop: 'Rice / Paddy (धान)',
    category: 'nutrient_deficiency',
    categoryLabel: 'Nutrient Deficiency',
    tags: ['Rice', 'Paddy', 'Yellowing', 'Nitrogen', 'Zinc', 'Khaira', 'Waterlogging'],
    summary: 'Yellowing in paddy lower leaves indicates mobile nitrogen starvation or root asphyxiation, whereas rusty patches with green veins indicate zinc deficiency (Khaira).',
    symptoms: [
      'Lower/older leaves turn uniformly pale yellow starting from the leaf tips along the midrib.',
      'Reduced tillering and stunted vegetative height.',
      'Rusty reddish-brown spots coalescing into patches on emerging leaves in Zinc deficiency.'
    ],
    diagnosticChecklist: [
      'Inspect whether yellowing is on older bottom leaves (Nitrogen) or newer leaves (Zinc/Iron).',
      'Examine leaf veins: if veins stay green while tissue yellows, it is interveinal chlorosis.',
      'Check root condition: dark blackened roots with rotten egg smell indicate stagnant water root suffocation.'
    ],
    immediateFieldActions: [
      'Drain standing stagnant water immediately for 2 to 3 days to aerate roots.',
      'Halt broadcasting un-coated urea into flooded stagnant water to avoid root burn.'
    ],
    remedies: {
      cultural: [
        'Practice Alternate Wetting and Drying (AWD) rather than continuous submergence.',
        'Apply nitrogen in 3 equal splits: 1/3rd basal, 1/3rd active tillering, 1/3rd panicle initiation.'
      ],
      biological: [
        'Apply Azospirillum / Blue-Green Algae (BGA) @ 10 kg/ha mixed with 50 kg decomposed FYM.',
        'Spray 3% Panchagavya or 1% filtered cow urine solution for rapid vegetative recovery.'
      ],
      chemicalWithSafety: [
        'For Nitrogen deficiency: Top-dress Neem-coated Urea @ 22-25 kg/acre followed by light irrigation.',
        'For Zinc deficiency (Khaira): Spray Zinc Sulphate (21%) @ 5 g + Slaked Lime @ 2.5 g per liter of water.'
      ]
    },
    dosages: [
      {
        name: 'Neem Coated Urea (NCU)',
        type: 'chemical',
        dosagePerLiter: '10 g/L (for foliar emergency)',
        dosagePerAcre: '22-25 kg/acre (topdress)',
        timing: 'Morning or late evening after water drainage',
        safetyEquipment: ['Protective gloves', 'Face mask', 'Washing hands with soap after application']
      },
      {
        name: 'Zinc Sulphate (Heptahydrate 21%) + Lime',
        type: 'chemical',
        dosagePerLiter: '5 g Zinc + 2.5 g Lime / L',
        dosagePerAcre: '1 kg Zinc + 500 g Lime in 200 L water',
        timing: 'Clear morning after dew evaporates',
        safetyEquipment: ['Eye protection goggles', 'Rubber gloves', 'Mask']
      }
    ],
    whyItWorks: 'Nitrogen is mobile in plant tissue; when roots are oxygen-starved or soil nitrogen is low, plants translocate nitrogen from old leaves to new growth. Supplying balanced foliar nutrition and aerating the soil directly re-activates chlorophyll production.',
    icarCitation: 'ICAR-National Rice Research Institute (NRRI), Cuttack & PAU Agronomy Division',
    lastUpdated: '2026-10-15T00:00:00Z',
    version: 1,
    readingTimeMinutes: 3,
    fileSizeBytes: 2840
  },

  // 2. Wheat - Stripe Rust (Yellow Rust)
  {
    id: 'art-wheat-yellow-rust',
    title: 'Wheat Yellow Rust (Stripe Rust): Early Detection & Management',
    nativeTitle: 'गेहूं का पीला रतुआ (स्ट्राइप रस्ट): समय पर पहचान और वैज्ञानिक उपचार',
    crop: 'Wheat (गेहूं)',
    category: 'crop_disease',
    categoryLabel: 'Crop Disease',
    tags: ['Wheat', 'Yellow Rust', 'Stripe Rust', 'Puccinia', 'Fungicide', 'Propiconazole'],
    summary: 'Airborne fungal rust causing bright yellow powdery lines on leaves during cool humid winter weather (10-20°C). Can cause 40-70% yield loss if flag leaf is infected.',
    symptoms: [
      'Bright yellow powdery pustules arranged in distinct stripes parallel to leaf veins.',
      'Yellow powder easily rubs off on fingertips or white cotton cloth.',
      'Premature drying of foliage and formation of shriveled, light grains.'
    ],
    diagnosticChecklist: [
      'Perform fingertip rub test: if yellow powder stains fingers, it is live rust spores.',
      'Check if pustules are in straight parallel lines along leaf veins (distinguishes from brown rust).',
      'Inspect northern low-lying, damp areas of the field where morning fog persists.'
    ],
    immediateFieldActions: [
      'Isolate the infected field patch; avoid moving from diseased to healthy fields.',
      'Immediately stop excess topdressing of nitrogen/urea which accelerates fungal spread.'
    ],
    remedies: {
      cultural: [
        'Sow rust-resistant varieties recommended by IIWBR (DBW 187, DBW 222, PBW 725, HD 3086).',
        'Maintain clean field borders and ensure proper drainage.'
      ],
      biological: [
        'Preventative foliar spray of Trichoderma harzianum @ 5g/L during early vegetative stage.',
        'Spray 5% Neem Seed Kernel Extract (NSKE) at flag leaf emergence.'
      ],
      chemicalWithSafety: [
        'On first detection of yellow stripes: Spray Propiconazole 25% EC @ 1 ml/L (200 ml in 200 L water/acre).',
        'Alternative: Tebuconazole 25.9% EC @ 1 ml/L or Azoxystrobin + Difenoconazole @ 1 ml/L.'
      ]
    },
    dosages: [
      {
        name: 'Propiconazole 25% EC (Tilt)',
        type: 'chemical',
        dosagePerLiter: '1.0 ml / L',
        dosagePerAcre: '200 ml in 200 L water',
        timing: 'On first sign of yellow pustules; spray in clear morning',
        waitingPeriodDays: 30,
        safetyEquipment: ['Full protective suit', 'Rubber gloves', 'N95 respirator', 'Eye shield']
      }
    ],
    whyItWorks: 'Triazole fungicides like Propiconazole inhibit ergosterol biosynthesis in the fungal cell wall, halting spore germination and curing existing leaf lesions within 48 to 72 hours.',
    icarCitation: 'ICAR-Indian Institute of Wheat & Barley Research (IIWBR), Karnal',
    lastUpdated: '2026-10-18T00:00:00Z',
    version: 1,
    readingTimeMinutes: 4,
    fileSizeBytes: 3120
  },

  // 3. Cotton - Pink Bollworm (Gulabi Sundi)
  {
    id: 'art-cotton-pink-bollworm',
    title: 'Cotton Pink Bollworm (Pectinophora gossypiella): IPM Protocol',
    nativeTitle: 'कपास में गुलाबी सुंडी का एकीकृत कीट प्रबंधन (IPM)',
    crop: 'Cotton (कपास)',
    category: 'pest_management',
    categoryLabel: 'Pest Management',
    tags: ['Cotton', 'Pink Bollworm', 'Pheromone Trap', 'IPM', 'Boll Drop'],
    summary: 'Larvae bore into green cotton bolls within 24 hours of hatching. Requires pheromone trapping, timely destruction of rosetted flowers, and window-targeted bio-sprays.',
    symptoms: [
      'Rosetted flowers that stay twisted and fail to open naturally.',
      'Small entrance bore-holes on developing green bolls plugged with excreta.',
      'Premature shedding of squares and young bolls with stained, damaged lint.'
    ],
    diagnosticChecklist: [
      'Dissect 10 randomly collected dropped green bolls: look for pinkish caterpillars inside.',
      'Check for rosetted flowers tied with larval webbing.',
      'Monitor pheromone traps: ETL is 8 moths per trap per night for 3 consecutive nights.'
    ],
    immediateFieldActions: [
      'Handpick and destroy rosetted flowers and fallen dropped bolls every morning.',
      'Install 4-5 pheromone traps per acre at canopy height to track adult moth flushes.'
    ],
    remedies: {
      cultural: [
        'Avoid ratoon cotton and stack cotton stalks far away from active fields.',
        'Plant border rows of maize or cowpea to attract beneficial ladybird predators.'
      ],
      biological: [
        'Release Trichogramma bactrae egg parasitoid @ 60,000 per acre at weekly intervals.',
        'Spray Neem Oil (Azadirachtin 1500 ppm) @ 5 ml/L at first flowering square stage.'
      ],
      chemicalWithSafety: [
        'If ETL crossed (>8 moths/trap/night or 10% damaged bolls): Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.',
        'Rotate insecticide chemical classes to prevent resistance buildup.'
      ]
    },
    dosages: [
      {
        name: 'Chlorantraniliprole 18.5% SC (Coragen)',
        type: 'chemical',
        dosagePerLiter: '0.3 ml / L',
        dosagePerAcre: '60 ml in 200 L water',
        timing: 'Late afternoon spray when moths are active',
        waitingPeriodDays: 20,
        safetyEquipment: ['Chemical resistant gloves', 'Face shield', 'Protective coverall']
      },
      {
        name: 'Azadirachtin 1500 ppm (Neem Oil)',
        type: 'biological',
        dosagePerLiter: '5.0 ml / L',
        dosagePerAcre: '1 Liter in 200 L water',
        timing: 'Evening hours; gentle on non-target pollinators',
        safetyEquipment: ['Basic gloves', 'Wash with water if contact occurs']
      }
    ],
    whyItWorks: 'Once larvae enter bolls, insecticides cannot reach them. Pheromone monitoring combined with egg parasitoids and ryanodine receptor blockers targets early-instar caterpillars before internal burrowing occurs.',
    icarCitation: 'ICAR-Central Institute for Cotton Research (CICR), Nagpur',
    lastUpdated: '2026-10-20T00:00:00Z',
    version: 1,
    readingTimeMinutes: 4,
    fileSizeBytes: 3350
  },

  // 4. Mustard - Aphids (Mahoo / Chepa)
  {
    id: 'art-mustard-aphids',
    title: 'Mustard Aphid (Lipaphis erysimi) Control & Honeybee Protection',
    nativeTitle: 'सरसों में चेपा/माहू कीट नियंत्रण और मधुमक्खी संरक्षण',
    crop: 'Mustard / Rapeseed (सरसों / राई)',
    category: 'pest_management',
    categoryLabel: 'Pest Management',
    tags: ['Mustard', 'Aphid', 'Mahoo', 'Chepa', 'Honeybee', 'Thiamethoxam'],
    summary: 'Tiny green/grey sap-sucking insects colonizing flowering branches and pods during cloudy winter weather. Spray strictly after 3 PM to protect cross-pollinating honeybees.',
    symptoms: [
      'Dense colonies of small soft-bodied insects covering the top 10-15 cm of flowering twigs.',
      'Curled inflorescence, black sooty mould from sticky honeydew secretions.',
      'Poor seed setting and shriveled grains with reduced oil content.'
    ],
    diagnosticChecklist: [
      'Examine central flowering racemes: check if aphid colonies cover more than 1.5-2 cm.',
      'Check weather: cloudy, humid, cool weather (12-18°C) triggers explosive aphid breeding.',
      'Check for ladybird beetle grubs (Coccinella) feeding on aphids before spraying.'
    ],
    immediateFieldActions: [
      'Clip and destroy heavily infested initial border twigs before aphids disperse across the field.',
      'Conserve ladybird beetles and syrphid fly predators.'
    ],
    remedies: {
      cultural: [
        'Complete mustard sowing between 10th and 25th October to escape peak aphid flight.',
        'Avoid excessive nitrogen fertilizer which causes succulent sap attractive to pests.'
      ],
      biological: [
        'Foliar spray of Verticillium lecanii entomopathogenic fungi @ 5 g/L during humid evenings.',
        'Spray 5% Neem Seed Kernel Extract (NSKE) or Neem oil @ 5 ml/L.'
      ],
      chemicalWithSafety: [
        'If aphid index exceeds ETL: Dimethoate 30% EC @ 1.5 ml/L or Thiamethoxam 25% WG @ 0.2 g/L.',
        'CRITICAL SAFETY MANDATE: Spray ONLY in late afternoon (after 3:30 PM) when honeybees have returned to hives.'
      ]
    },
    dosages: [
      {
        name: 'Thiamethoxam 25% WG',
        type: 'chemical',
        dosagePerLiter: '0.2 g / L',
        dosagePerAcre: '40 g in 200 L water',
        timing: 'Late afternoon ONLY (after 3:30 PM)',
        waitingPeriodDays: 21,
        safetyEquipment: ['Rubber apron', 'Nitrile gloves', 'Dust mask']
      }
    ],
    whyItWorks: 'Aphids multiply rapidly through parthenogenesis. Late afternoon spraying ensures maximum contact with pest colonies while honeybees, which contribute to 25% of mustard pollination, are completely shielded.',
    icarCitation: 'ICAR-Directorate of Rapeseed-Mustard Research (DRMR), Bharatpur',
    lastUpdated: '2026-10-22T00:00:00Z',
    version: 1,
    readingTimeMinutes: 3,
    fileSizeBytes: 2980
  },

  // 5. Tomato & Chili - Leaf Curl Virus (ToLCV)
  {
    id: 'art-tomato-leaf-curl',
    title: 'Tomato & Chili Leaf Curl Virus: Whitefly Vector Management',
    nativeTitle: 'टमाटर और मिर्च का पर्ण कुंचन रोग (मुर्रैया): सफेद मक्खी रोकथाम',
    crop: 'Tomato & Chili (टमाटर और मिर्च)',
    category: 'crop_disease',
    categoryLabel: 'Crop Disease',
    tags: ['Tomato', 'Chili', 'Leaf Curl', 'Whitefly', 'Virus', 'Sticky Trap'],
    summary: 'Systemic Begomovirus transmitted by Whitefly (Bemisia tabaci). Chemical fungicides cannot cure viral plant cells; vector management and rogueing are essential.',
    symptoms: [
      'Upward curling, puckering, and severe crinkling of foliage.',
      'Leaves become thick, brittle, and leathery with stunted inter-nodes.',
      'Flower shedding and formation of small, misshapen fruits.'
    ],
    diagnosticChecklist: [
      'Observe curl direction: upward cupping with yellow veins indicates virus; downward boat-shaped curl indicates broad mites.',
      'Tap plants to observe if tiny white insects flutter from under the leaves.',
      'Check if nursery seedlings were protected under net covers.'
    ],
    immediateFieldActions: [
      'Uproot (rogue out) severely stunted viral plants immediately and bury them to stop vector spread.',
      'Install 15-20 yellow sticky traps per acre at 1 foot above the crop canopy.'
    ],
    remedies: {
      cultural: [
        'Raise seedlings in nursery under 40-mesh insect-proof nylon nets.',
        'Plant 3 barrier rows of maize, sorghum, or pearl millet around the vegetable plot.'
      ],
      biological: [
        'Spray Neem Oil (Azadirachtin 10,000 ppm) @ 2 ml/L at 10-day intervals.',
        'Spray sour buttermilk (chhaas) @ 50 ml/L as an immune booster.'
      ],
      chemicalWithSafety: [
        'For whitefly control: Acetamiprid 20% SP @ 0.3 g/L or Spiromesifen 22.9% SC @ 1 ml/L.',
        'Strictly follow 5 to 7 days pre-harvest waiting interval before picking ripe vegetables.'
      ]
    },
    dosages: [
      {
        name: 'Acetamiprid 20% SP',
        type: 'chemical',
        dosagePerLiter: '0.3 g / L',
        dosagePerAcre: '60 g in 200 L water',
        timing: 'Cool morning spray with thorough undersurface leaf coverage',
        waitingPeriodDays: 7,
        safetyEquipment: ['Protective eyewear', 'Rubber gloves', 'Mask']
      }
    ],
    whyItWorks: 'Plant viruses cannot be eliminated once inside vascular bundles. Suppressing the whitefly vector and removing early infected source plants stops the epidemic before it sweeps through the vegetable plot.',
    icarCitation: 'ICAR-Indian Institute of Horticultural Research (IIHR), Bengaluru',
    lastUpdated: '2026-10-24T00:00:00Z',
    version: 1,
    readingTimeMinutes: 3,
    fileSizeBytes: 3100
  },

  // 6. Soil Health - Balanced NPK & Micronutrients
  {
    id: 'art-soil-balanced-npk',
    title: 'Soil Health & Scientific Balanced NPK (4:2:1) Fertilization',
    nativeTitle: 'मृदा स्वास्थ्य और संतुलित उर्वरक प्रयोग (NPK 4:2:1)',
    crop: 'All Field Crops (समस्त फसलें)',
    category: 'nutrient_deficiency',
    categoryLabel: 'Soil & Nutrition',
    tags: ['Soil', 'Fertilizer', 'NPK', 'Urea', 'DAP', 'Zinc', 'Gypsum', 'Organic Carbon'],
    summary: 'Guidelines for correcting soil hardpans, restoring organic carbon, and applying balanced NPK with split nitrogen applications rather than single urea overdoses.',
    symptoms: [
      'Stagnant crop yields despite increasing urea application.',
      'Soil surface crusting, compaction, and slow water absorption.',
      'Deficiencies of secondary nutrients like Sulfur, Zinc, and Boron.'
    ],
    diagnosticChecklist: [
      'Check Soil Health Card values: organic carbon should ideally be above 0.5%.',
      'Test soil pH: pH > 8.2 indicates sodic/alkaline soil requiring gypsum.',
      'Review total urea bags applied per acre: more than 2.5 bags/acre is often wasteful.'
    ],
    immediateFieldActions: [
      'Never apply more than 1 bag of urea in a single dressing; always split nitrogen into 2-3 stages.',
      'Incorporate 5 tonnes of well-rotted farmyard manure (FYM) or 2 tonnes vermicompost per acre.'
    ],
    remedies: {
      cultural: [
        'Practice green manuring with Sesbania (Dhaincha) ploughed back at 45 days.',
        'Rotate cereals with deep-rooted leguminous pulses (moong, urad, gram) to fix atmospheric nitrogen.'
      ],
      biological: [
        'Treat seeds with Rhizobium (for pulses) and Azotobacter / PSB @ 250 g per 10 kg seed.',
        'Apply 200 liters of Jeevamrut with irrigation water once a month.'
      ],
      chemicalWithSafety: [
        'Apply balanced N:P:K at 4:2:1 ratio adjusted to soil test values.',
        'For sodic soils: Broadcast agricultural gypsum @ 1-2 tonnes/acre followed by light flushing.'
      ]
    },
    dosages: [
      {
        name: 'Single Super Phosphate (SSP) - Phosphorus & Sulfur',
        type: 'chemical',
        dosagePerLiter: 'N/A (soil application)',
        dosagePerAcre: '150 kg / acre basal',
        timing: 'During final field preparation before sowing',
        safetyEquipment: ['Dust mask', 'Gloves']
      }
    ],
    whyItWorks: 'Excessive nitrogen without phosphorus and potassium leads to soft, succulent vegetative tissue prone to fungal attacks. Balanced nutrition strengthens cell walls and promotes deep root architecture.',
    icarCitation: 'ICAR-Indian Institute of Soil Science (IISS), Bhopal',
    lastUpdated: '2026-10-25T00:00:00Z',
    version: 1,
    readingTimeMinutes: 4,
    fileSizeBytes: 3200
  },

  // 7. Organic Farming - Jeevamrut & Bio-pesticides
  {
    id: 'art-organic-jeevamrut',
    title: 'Natural Farming Formulations: Jeevamrut, Beejamrut & Neem Seed Extract',
    nativeTitle: 'प्राकृतिक खेती के सूत्र: जीवामृत, बीजामृत और नीमास्त्र निर्माण विधि',
    crop: 'All Crops (प्राकृतिक एवं जैविक खेती)',
    category: 'organic_farming',
    categoryLabel: 'Organic Farming',
    tags: ['Organic', 'Jeevamrut', 'Beejamrut', 'Neem', 'Biofertilizer', 'Natural Farming'],
    summary: 'Step-by-step preparation of microbial culture (Jeevamrut), seed disinfectant (Beejamrut), and botanical sprays for cost-free sustainable farming.',
    symptoms: [
      'Farmers seeking chemical-free production, improved soil moisture retention, and reduced input costs.'
    ],
    diagnosticChecklist: [
      'Use indigenous desi cow dung and urine for high microbial diversity.',
      'Ensure jaggery is non-chemical (dark black/brown) and pulse flour is fresh.',
      'Ferment in shade under a jute bag cover, stirring clockwise twice daily.'
    ],
    immediateFieldActions: [
      'Prepare Jeevamrut 48 to 72 hours before scheduled irrigation.'
    ],
    remedies: {
      cultural: [
        'Mulching (Achhadan) with crop residues (paddy straw, maize stalks) to conserve soil moisture.',
        'Multi-cropping with diverse root depths to cultivate varied soil biology.'
      ],
      biological: [
        'Jeevamrut recipe: 200 L water + 10 kg desi cow dung + 10 L cow urine + 2 kg jaggery + 2 kg gram flour + handful of virgin forest/bund soil.',
        'Beejamrut seed treatment: 5 L cow urine + 5 kg dung + 50 g lime + 20 L water for 100 kg seed.',
        'Neemastra / NSKE 5%: 5 kg crushed neem leaves/seeds boiled in water for foliar pest control.'
      ],
      chemicalWithSafety: [
        'Zero synthetic chemicals applied in this system.'
      ]
    },
    dosages: [
      {
        name: 'Liquid Jeevamrut',
        type: 'biological',
        dosagePerLiter: '100 ml / L (foliar) or 200 L / acre (fertigation)',
        dosagePerAcre: '200 Liters with flood/drip irrigation',
        timing: 'Every 21 to 30 days during active crop growth',
        safetyEquipment: ['None required; safe non-toxic natural formulation']
      }
    ],
    whyItWorks: 'One gram of indigenous cow dung contains up to 500 crore beneficial microbes. Inoculating soil with active microbial cultures accelerates organic matter decomposition and converts insoluble soil minerals into plant-absorbable forms.',
    icarCitation: 'ICAR-National Institute of Natural Farming & PKVY Guidelines',
    lastUpdated: '2026-10-26T00:00:00Z',
    version: 1,
    readingTimeMinutes: 4,
    fileSizeBytes: 3410
  },

  // 8. Government Agricultural Schemes
  {
    id: 'art-govt-schemes-guide',
    title: 'Complete Guide to Central Agricultural Schemes: PM-KISAN, PMFBY & KCC',
    nativeTitle: 'प्रमुख सरकारी कृषि योजनाएं: पीएम किसान, फसल बीमा और केसीसी',
    crop: 'All Indian Farmers (समस्त किसान)',
    category: 'government_scheme',
    categoryLabel: 'Government Schemes',
    tags: ['PM-KISAN', 'PMFBY', 'KCC', 'Crop Insurance', 'Subsidy', 'DBT', 'e-KYC'],
    summary: 'Eligibility, documentation, and grievance mechanisms for PM-KISAN (₹6,000/yr), PMFBY crop damage claims within 72 hours, and Kisan Credit Card at 4% interest.',
    symptoms: [
      'Installment stopped, crop damage due to unseasonal rain/hail, or working capital credit needed.'
    ],
    diagnosticChecklist: [
      'Check PM-KISAN status: verify Aadhaar seeding, active bank account, and land seeding on pmkisan.gov.in.',
      'For crop loss under PMFBY: ensure loss is reported within 72 hours of weather event via Crop Insurance App or toll-free 14447.',
      'Check KCC limit: up to ₹3 lakh eligible at 4% effective interest upon prompt annual renewal.'
    ],
    immediateFieldActions: [
      'Complete biometric or OTP e-KYC on the official PM-KISAN mobile app.',
      'Take georeferenced photos of waterlogged/damaged crops as evidence for insurance surveyors.'
    ],
    remedies: {
      cultural: [
        'PM-KISAN: ₹6,000 annually paid in 3 four-monthly installments of ₹2,000 directly via DBT.',
        'PMFBY: Premium rates capped at 2% for Kharif crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops.',
        'Kisan Credit Card (KCC): Covers crop cultivation expenses, post-harvest costs, and maintenance of farm assets.'
      ],
      biological: [
        'Sub-Mission on Seeds and Planting Material (SMSP) provides subsidized certified seed minikits through state agriculture departments.'
      ],
      chemicalWithSafety: [
        'National Mission on Edible Oils - Oilseeds: Subsidies on certified mustard and groundnut seed kits.'
      ]
    },
    dosages: [
      {
        name: 'Official Toll-Free Helplines',
        type: 'cultural',
        dosagePerLiter: 'N/A',
        dosagePerAcre: 'Kisan Call Center: 1800-180-1551 | PMFBY: 14447',
        timing: '6:00 AM to 10:00 PM, 7 days a week',
        safetyEquipment: ['Have Aadhaar and survey/khasra number ready']
      }
    ],
    whyItWorks: 'These flagship government schemes provide direct liquidity and financial safety nets to prevent debt distress caused by climate volatility or localized crop failures.',
    icarCitation: 'Ministry of Agriculture & Farmers Welfare (agricoop.nic.in)',
    lastUpdated: '2026-10-28T00:00:00Z',
    version: 1,
    readingTimeMinutes: 4,
    fileSizeBytes: 3520
  }
];
