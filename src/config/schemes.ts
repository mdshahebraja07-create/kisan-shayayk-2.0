export interface AgriScheme {
  id: string;
  name: string;
  hindiName: string;
  category: 'Direct Income' | 'Insurance' | 'Soil & Inputs' | 'Market & Credit' | 'Solar & Irrigation';
  summary: string;
  benefits: string;
  eligibility: string;
  howToApply: string;
  officialPortal: string;
  helpline: string;
}

export const VERIFIED_AGRI_SCHEMES: AgriScheme[] = [
  {
    id: 'pm-kisan',
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    hindiName: 'प्रधानमंत्री किसान सम्मान निधि',
    category: 'Direct Income',
    summary: 'Direct income support of ₹6,000 per year transferred directly to the bank accounts of landholding farmer families in three equal instalments of ₹2,000 every 4 months.',
    benefits: '₹6,000 per year via DBT (Direct Benefit Transfer)',
    eligibility: 'All landholding farmer families with cultivable land in their names (subject to exclusion criteria like institutional landholders, income tax payees).',
    howToApply: 'Self-registration through pmkisan.gov.in portal or via local CSC (Common Service Centre) or State Agriculture Department.',
    officialPortal: 'https://pmkisan.gov.in',
    helpline: '155261 / 011-24300606'
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    hindiName: 'प्रधानमंत्री फसल बीमा योजना',
    category: 'Insurance',
    summary: 'Comprehensive crop insurance covering yield loss from non-preventable natural risks (drought, flood, pest outbreaks, hailstorm, unseasonal rain).',
    benefits: 'Low premium: 2% for Kharif, 1.5% for Rabi foodgrains/oilseeds, 5% for commercial/horticultural crops; balance subsidized by Government.',
    eligibility: 'All farmers growing notified crops in notified areas including sharecroppers and tenant farmers.',
    howToApply: 'Through national crop insurance portal (pmfby.gov.in), bank branch where crop loan is taken, or authorized insurance agents.',
    officialPortal: 'https://pmfby.gov.in',
    helpline: '1800-180-1551 (Kisan Call Centre)'
  },
  {
    id: 'soil-health-card',
    name: 'Soil Health Card Scheme (SHC)',
    hindiName: 'मृदा स्वास्थ्य कार्ड योजना',
    category: 'Soil & Inputs',
    summary: 'Provides farmers with crop-wise nutrient status and customized fertilizer dosage recommendations (macro and micronutrients) to restore soil fertility and cut wasteful costs.',
    benefits: 'Detailed 12-parameter soil testing report with tailored NPK, secondary, and micronutrient dosage.',
    eligibility: 'Every farmer in India can submit soil samples through their local KVK or village Agriculture Extension Officer.',
    howToApply: 'Contact Village Agriculture Worker (Kisan Mitra) or visit nearest Krishi Vigyan Kendra (KVK).',
    officialPortal: 'https://soilhealth.dac.gov.in',
    helpline: '1800-180-1551'
  },
  {
    id: 'enam',
    name: 'National Agriculture Market (e-NAM)',
    hindiName: 'राष्ट्रीय कृषि बाजार (ई-नाम)',
    category: 'Market & Credit',
    summary: 'A pan-India electronic trading portal that networks existing APMC mandis to create a unified national market for agricultural commodities with transparent price discovery.',
    benefits: 'Better prices through online auctions, transparent bidding, electronic weighing, and direct online payment into farmer bank account.',
    eligibility: 'Any farmer holding agricultural produce seeking to sell at networked APMC mandis.',
    howToApply: 'Register at enam.gov.in with bank passbook and identity proof at the nearest e-NAM mandi gate.',
    officialPortal: 'https://enam.gov.in',
    helpline: '1800-270-0224'
  },
  {
    id: 'pm-kusum',
    name: 'PM-KUSUM (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan)',
    hindiName: 'पीएम-कुसुम सौर पंप योजना',
    category: 'Solar & Irrigation',
    summary: 'Provides up to 60% subsidy for setting up standalone off-grid solar agricultural pumps and solarization of existing grid-connected agricultural pumps.',
    benefits: 'Subsidized green daytime irrigation; option to sell surplus solar power back to the grid for extra farmer income.',
    eligibility: 'Individual farmers, farmer groups, cooperatives, and Water User Associations with eligible farmland.',
    howToApply: 'Through State Renewable Energy Development Agency (SREDA) portal.',
    officialPortal: 'https://pmkusum.mnre.gov.in',
    helpline: '1800-180-3333'
  }
];
