import { SupportTicket } from '../types/ticket';

export const INITIAL_SEED_TICKETS: SupportTicket[] = [
  {
    id: 'KS-2026-8492',
    createdAt: '2026-10-28T09:15:00Z',
    updatedAt: '2026-10-28T10:45:00Z',
    status: 'Response Available',
    priority: 'Critical',
    farmerName: 'Balwinder Singh',
    farmerPhone: '+91 98765-XXXXX',
    state: 'Punjab',
    district: 'Ludhiana',
    crop: 'Wheat (PBW 550)',
    category: 'Crop Disease',
    language: 'Punjabi',
    farmerQuestion: 'ਕਣਕ ਦੇ ਪੱਤਿਆਂ ਤੇ ਪੀਲੇ ਰੰਗ ਦੀ ਧੂੜੀ ਵਰਗੀਆਂ ਧਾਰੀਆਂ ਦਿਖ ਰਹੀਆਂ ਹਨ। ਪੂਰਾ ਖੇਤ ਪ੍ਰਭਾਵਿਤ ਹੋ ਰਿਹਾ ਹੈ। (Yellow powdery stripes on wheat leaves)',
    conversationSummary: 'Farmer reported sudden appearance of linear yellow pustules across 4 acres of 45-day wheat crop following recent humid cloudy days. Suspected Yellow/Stripe Rust (Puccinia striiformis). High financial risk.',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    aiPreliminaryObservations: 'Visual symptoms strongly correlate with Yellow Rust (Stripe rust) pustules arranged linearly. Critical spread potential due to prevailing low temperatures (12-18°C) and dew. Escalated due to severe yield loss risk (>40%) without prompt KVK intervention.',
    uncertaintyScore: 35,
    escalationReason: 'Potentially epidemic rust outbreak requiring immediate certified fungicide dosage and official KVK confirmation.',
    farmerConsentGranted: true,
    assignedExpert: {
      id: 'EXP-PAU-01',
      name: 'Dr. Gurpreet Singh',
      title: 'Principal Plant Pathologist',
      institution: 'Punjab Agricultural University (PAU), Ludhiana'
    },
    expertResponse: {
      respondedAt: '2026-10-28T10:40:00Z',
      expertName: 'Dr. Gurpreet Singh',
      institution: 'PAU Ludhiana / ICAR Regional Station',
      officialDiagnosis: 'Confirmed Yellow (Stripe) Rust caused by Puccinia striiformis f. sp. tritici.',
      recommendedActions: [
        'Do not delay spray. Immediately spray Propiconazole 25% EC (Tilt / Bumper) @ 1 ml per litre of water (200 ml in 200 litres water per acre).',
        'Use hollow cone nozzle and ensure complete foliage coverage during sunny afternoon hours after dew has evaporated.',
        'Avoid excessive urea top-dressing as high nitrogen aggravates rust susceptibility.'
      ],
      preventiveMeasures: [
        'Inform neighboring farmers in the village to inspect their fields immediately.',
        'Adopt resistant varieties such as HD 3226 or DBW 187 in the upcoming rabi season.'
      ],
      translatedResponse: 'ਤੁਰੰਤ ਟਿਲਟ (ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ 25% ਈ.ਸੀ.) 200 ਮਿ.ਲੀ. ਨੂੰ 200 ਲੀਟਰ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਪ੍ਰਤੀ ਏਕੜ ਛਿੜਕਾਅ ਕਰੋ। ਤ੍ਰੇਲ ਸੁੱਕਣ ਤੋਂ ਬਾਅਦ ਦੁਪਹਿਰ ਵੇਲੇ ਹੀ ਸਪਰੇਅ ਕਰੋ।',
      referenceDocs: ['PAU Package of Practices for Rabi Crops (Wheat Disease Advisory 2026)']
    },
    expertInternalNotes: 'Follow-up call placed to KVK Ludhiana field extension agent for cluster monitoring.',
    auditTrail: [
      {
        id: 'aud-1',
        timestamp: '2026-10-28T09:15:00Z',
        actor: 'AI Chatbot Triage',
        role: 'System',
        action: 'Case Created',
        details: 'Escalated from Punjabi conversation due to high epidemic risk.'
      },
      {
        id: 'aud-2',
        timestamp: '2026-10-28T09:30:00Z',
        actor: 'Dr. Gurpreet Singh',
        role: 'Agronomist',
        action: 'Assigned',
        details: 'Assigned to Wheat Pathology Desk.'
      },
      {
        id: 'aud-3',
        timestamp: '2026-10-28T10:40:00Z',
        actor: 'Dr. Gurpreet Singh',
        role: 'Agronomist',
        action: 'Official Response Issued',
        details: 'Recommended Propiconazole 25% EC spray. Status moved to Response Available.'
      }
    ]
  },
  {
    id: 'KS-2026-7319',
    createdAt: '2026-10-28T11:20:00Z',
    updatedAt: '2026-10-28T11:45:00Z',
    status: 'Awaiting Expert Review',
    priority: 'High',
    farmerName: 'Rameshwar Patil',
    farmerPhone: '+91 94231-XXXXX',
    state: 'Maharashtra',
    district: 'Yavatmal',
    crop: 'Bt Cotton',
    category: 'Pest Infestation',
    language: 'Marathi',
    farmerQuestion: 'कपाशीच्या बोंडात गुलाबी अळी (Pink Bollworm) दिसत आहे. बोंडे गळत आहेत. (Pink bollworm larvae observed inside cotton bolls)',
    conversationSummary: 'Farmer reported 80-day old cotton crop with rosace flowers and internal damage in newly formed green bolls. Larval entry holes plugged with frass. High distress.',
    imageUrl: 'https://images.unsplash.com/photo-1594771804886-a933bb2d609b?auto=format&fit=crop&w=600&q=80',
    aiPreliminaryObservations: 'Characteristic rosette flower symptoms and entrance of Pectinophora gossypiella (Pink Bollworm). AI cannot prescribe off-label chemical cocktail due to resistance risk.',
    uncertaintyScore: 50,
    escalationReason: 'Pest resistance management requires official CICR (Central Institute for Cotton Research) window-based protocol.',
    farmerConsentGranted: true,
    assignedExpert: {
      id: 'EXP-CICR-02',
      name: 'Dr. Ananya Sen',
      title: 'Senior Entomologist',
      institution: 'ICAR-CICR Nagpur'
    },
    auditTrail: [
      {
        id: 'aud-4',
        timestamp: '2026-10-28T11:20:00Z',
        actor: 'AI Chatbot Triage',
        role: 'System',
        action: 'Case Created',
        details: 'Escalated from Marathi session upon farmer explicit request for entomologist review.'
      },
      {
        id: 'aud-5',
        timestamp: '2026-10-28T11:45:00Z',
        actor: 'Routing Engine',
        role: 'System',
        action: 'Routed to Cotton Entomology Division',
        details: 'Transferred to Dr. Ananya Sen.'
      }
    ]
  },
  {
    id: 'KS-2026-6104',
    createdAt: '2026-10-28T14:00:00Z',
    updatedAt: '2026-10-28T14:10:00Z',
    status: 'Submitted',
    priority: 'Medium',
    farmerName: 'Venkata Reddy',
    farmerPhone: '+91 99482-XXXXX',
    state: 'Andhra Pradesh',
    district: 'Guntur',
    crop: 'Tomato',
    category: 'Crop Disease',
    language: 'Telugu',
    farmerQuestion: 'టమాటా ఆకులపై నల్లటి వలయాలు (concentrate rings) ఏర్పడి ఆకులు ఎండిపోతున్నాయి. (Black concentric rings on tomato foliage)',
    conversationSummary: 'Farmer seeking treatment for concentric target-like brown spots on lower foliage spreading upward. Suspected Early Blight (Alternaria solani).',
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80',
    aiPreliminaryObservations: 'Target-board concentric rings characteristic of Alternaria solani. Recommended mulching and staking to avoid soil splash.',
    uncertaintyScore: 40,
    escalationReason: 'Farmer requested second opinion from KVK scientist regarding organic vs copper spray compatibility.',
    farmerConsentGranted: true,
    auditTrail: [
      {
        id: 'aud-6',
        timestamp: '2026-10-28T14:00:00Z',
        actor: 'AI Chatbot Triage',
        role: 'System',
        action: 'Case Created',
        details: 'Farmer requested verified biological control steps.'
      }
    ]
  }
];
