export interface AgrochemicalCompound {
  cid: number;
  name: string;
  category: 'Fungicide' | 'Insecticide' | 'Herbicide' | 'Bio-Pesticide' | 'Plant Nutrient';
  molecularFormula: string;
  molecularWeight: string;
  canonicalSmiles: string;
  iupacName?: string;
  xLogP?: number;
  tpsa?: number;
  hBondDonorCount?: number;
  hBondAcceptorCount?: number;
  rotatableBondCount?: number;
  image2dUrl: string;
  targetPathogensOrPests: string[];
  modeOfAction: string;
  whoToxicityClass: 'Class Ib (Highly Hazardous)' | 'Class II (Moderately Hazardous)' | 'Class III (Slightly Hazardous)' | 'Class U (Unlikely to Present Acute Hazard)';
  preHarvestIntervalDays: number;
  safetyPrecautions: string[];
  ghsHazards?: string[];
  registeredInIndia: boolean;
  icarAdvisories: string[];
}

export interface PlantPathogenGene {
  uniprotId: string;
  entryName: string;
  proteinName: string;
  geneName: string;
  organism: string;
  sequenceLength: number;
  functionSummary: string;
  resistanceMechanism: string;
  targetCrop: string;
  associatedDisease: string;
}

export interface AgriSciencePaper {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi?: string;
  abstract: string;
  crop: string;
  category: 'Chemical Efficacy' | 'IPM Biological Control' | 'Genetic Resistance' | 'Soil Pathology';
  url: string;
}
