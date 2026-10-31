import { AgrochemicalCompound, PlantPathogenGene, AgriSciencePaper } from '../types/science';

export const POPULAR_AGROCHEMICALS: AgrochemicalCompound[] = [
  {
    cid: 43234,
    name: 'Propiconazole',
    category: 'Fungicide',
    molecularFormula: 'C15H17Cl2N3O2',
    molecularWeight: '342.2',
    canonicalSmiles: 'CCCC1COC(O1)(CN2C=NC=N2)C3=C(C=C(C=C3)Cl)Cl',
    iupacName: '1-[[2-(2,4-dichlorophenyl)-4-propyl-1,3-dioxolan-2-yl]methyl]-1,2,4-triazole',
    xLogP: 3.7,
    tpsa: 48.1,
    hBondDonorCount: 0,
    hBondAcceptorCount: 4,
    rotatableBondCount: 4,
    image2dUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/43234/PNG?image_size=300x300',
    targetPathogensOrPests: ['Puccinia striiformis (Yellow Rust)', 'Puccinia triticina (Brown Rust)', 'Bipolaris sorokiniana (Spot Blotch)'],
    modeOfAction: 'FRAC Group 3: Demethylation Inhibitor (DMI). Blocks ergosterol biosynthesis in fungal cell membranes.',
    whoToxicityClass: 'Class II (Moderately Hazardous)',
    preHarvestIntervalDays: 30,
    safetyPrecautions: [
      'Wear protective rubber gloves, face mask, and eye goggles during mixing and spraying.',
      'Do not apply during high wind or within 48 hours of expected rain.',
      'Toxic to aquatic life; keep away from farm ponds, canals, and fish tanks.',
      'Maximum recommended dosage: 1 ml per litre water (200 ml in 200 L water/acre).'
    ],
    ghsHazards: ['H302: Harmful if swallowed', 'H317: May cause allergic skin reaction', 'H410: Very toxic to aquatic life with long lasting effects'],
    registeredInIndia: true,
    icarAdvisories: [
      'PAU Ludhiana & ICAR recommend single foliar spray at the very first sight of stripe rust pustules in wheat.',
      'Alternate with Mancozeb or Strobilurins to prevent triazole fungal resistance.'
    ]
  },
  {
    cid: 5281303,
    name: 'Azadirachtin',
    category: 'Bio-Pesticide',
    molecularFormula: 'C35H44O16',
    molecularWeight: '720.7',
    canonicalSmiles: 'CC1C2C(C(=O)C34C(CC(C5(C3CC6C4(O5)C7(C(C8=C(O7)C(=O)O8)O6)OC(=O)C)O2)O1)O)(C)C(=O)OC',
    iupacName: 'dimethyl (2aR,3S,4S,4aR,5S,7aS,8S,10R,10aS,10bR)-10-acetyloxy-3,5-dihydroxy-4-[(1S,2S,6S,8S,9R,11S)-2-hydroxy-11-methyl-5,7,10-trioxatetracyclo[6.3.1.02,6.09,11]dodec-3-en-9-yl]-4-methyl-8-[[(E)-2-methylbut-2-enoyl]oxy]-octahydro-1H-oxireno[f]isochromene-2a,7a-dicarboxylate',
    xLogP: 1.1,
    tpsa: 219.0,
    hBondDonorCount: 3,
    hBondAcceptorCount: 16,
    rotatableBondCount: 4,
    image2dUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/5281303/PNG?image_size=300x300',
    targetPathogensOrPests: ['Helicoverpa armigera', 'Aphids', 'Whiteflies', 'Leafminers', 'Spodoptera litura'],
    modeOfAction: 'Ecdysone receptor antagonist & antifeedant. Disrupts insect metamorphosis, molting, and feeding.',
    whoToxicityClass: 'Class U (Unlikely to Present Acute Hazard)',
    preHarvestIntervalDays: 3,
    safetyPrecautions: [
      'Extracted naturally from neem seeds (Azadirachta indica). Highly safe for humans and pollinators when dry.',
      'Spray in late afternoon to minimize UV photolytic degradation.',
      'Compatible with biological IPM beneficial insects like Trichogramma and Chrysoperla.'
    ],
    ghsHazards: ['H319: Causes serious eye irritation', 'H412: Harmful to aquatic life with long lasting effects'],
    registeredInIndia: true,
    icarAdvisories: [
      'Primary component of 1500 ppm and 10000 ppm formulations recommended across all vegetable and cotton crops.',
      'Zero synthetic chemical residue, ideal for organic export produce.'
    ]
  },
  {
    cid: 11153245,
    name: 'Chlorantraniliprole',
    category: 'Insecticide',
    molecularFormula: 'C18H14BrCl2N5O2',
    molecularWeight: '483.1',
    canonicalSmiles: 'CC1=CC(=NN1C2=C(C(=CC=C2)Cl)Cl)C(=O)NC3=C(C(=CC=C3)C(=O)NC)Br',
    iupacName: '3-bromo-N-[4-chloro-2-methyl-6-(methylcarbamoyl)phenyl]-1-(3-chloropyridin-2-yl)-1H-pyrazole-5-carboxamide',
    xLogP: 2.8,
    tpsa: 88.0,
    hBondDonorCount: 2,
    hBondAcceptorCount: 5,
    rotatableBondCount: 4,
    image2dUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/11153245/PNG?image_size=300x300',
    targetPathogensOrPests: ['Scirpophaga incertulas (Rice Yellow Stem Borer)', 'Pectinophora gossypiella (Pink Bollworm)', 'Spodoptera frugiperda (Fall Armyworm)'],
    modeOfAction: 'IRAC Group 28: Ryanodine receptor modulator. Causes uncontrolled release of internal calcium in insect muscle cells, leading to muscle paralysis and cessation of feeding.',
    whoToxicityClass: 'Class U (Unlikely to Present Acute Hazard)',
    preHarvestIntervalDays: 14,
    safetyPrecautions: [
      'Very low mammalian toxicity, but strictly adhere to water dilution ratios (60 ml in 200 L water/acre for 18.5% SC).',
      'Rotate with non-diamide insecticides to prevent resistance development in stem borers.'
    ],
    ghsHazards: ['H410: Very toxic to aquatic life with long lasting effects'],
    registeredInIndia: true,
    icarAdvisories: [
      'Official ICAR-NRRI recommendation for yellow stem borer management in paddy during tillering and panicle initiation.'
    ]
  },
  {
    cid: 86289060,
    name: 'Mancozeb',
    category: 'Fungicide',
    molecularFormula: 'C4H6MnN2S4Zn',
    molecularWeight: '332.7',
    canonicalSmiles: '[Mn+2].[Zn+2].[S-]C(=S)NCCNC([S-])=S.[S-]C(=S)NCCNC([S-])=S',
    iupacName: 'manganese(2+);zinc(2+);N-[2-(dithiocarboxylatoamino)ethyl]carbamodithioate',
    xLogP: 1.3,
    tpsa: 98.4,
    hBondDonorCount: 2,
    hBondAcceptorCount: 4,
    rotatableBondCount: 3,
    image2dUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/86289060/PNG?image_size=300x300',
    targetPathogensOrPests: ['Alternaria solani (Early Blight)', 'Phytophthora infestans (Late Blight)', 'Cercospora leaf spots'],
    modeOfAction: 'FRAC Group M03: Multi-site contact activity. Inactivates sulfhydryl groups of amino acids and enzymes of fungal cells, disrupting lipid metabolism and respiration.',
    whoToxicityClass: 'Class U (Unlikely to Present Acute Hazard)',
    preHarvestIntervalDays: 7,
    safetyPrecautions: [
      'Multi-site contact protectant: must be applied before pathogen infection or at earliest signs.',
      'Do not inhale dust; wear a dust respirator when preparing spray solution.',
      'Dosage: 2 to 2.5 g per litre of water.'
    ],
    ghsHazards: ['H317: May cause allergic skin reaction', 'H361d: Suspected of damaging the unborn child'],
    registeredInIndia: true,
    icarAdvisories: [
      'Standard broad-spectrum contact fungicide recommended by IIHR Bangalore and CPRI Shimla for solanaceous vegetable crops.'
    ]
  },
  {
    cid: 86583,
    name: 'Imidacloprid',
    category: 'Insecticide',
    molecularFormula: 'C9H10ClN5O2',
    molecularWeight: '255.66',
    canonicalSmiles: 'C1CN(C(=N1)[N+](=O)[O-])CC2=CN=C(C=C2)Cl',
    iupacName: 'N-[1-[(6-chloropyridin-3-yl)methyl]-4,5-dihydroimidazol-2-yl]nitramide',
    xLogP: 0.6,
    tpsa: 86.3,
    hBondDonorCount: 1,
    hBondAcceptorCount: 5,
    rotatableBondCount: 2,
    image2dUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/86583/PNG?image_size=300x300',
    targetPathogensOrPests: ['Bactrocera cucurbitae', 'Bemisia tabaci (Whitefly)', 'Amrasca biguttula (Jassids)', 'Nilaparvata lugens (Brown Planthopper)'],
    modeOfAction: 'IRAC Group 4A: Nicotinic acetylcholine receptor (nAChR) competitive modulator. Systemic uptake through xylem.',
    whoToxicityClass: 'Class II (Moderately Hazardous)',
    preHarvestIntervalDays: 21,
    safetyPrecautions: [
      'Highly toxic to honeybees (Apis cerana indica and Apis mellifera). DO NOT spray during active flowering/pollination hours.',
      'Use seed-treatment formulation (70 WS) rather than broadcast spraying where possible.'
    ],
    ghsHazards: ['H302: Harmful if swallowed', 'H410: Very toxic to aquatic life with long lasting effects'],
    registeredInIndia: true,
    icarAdvisories: [
      'Strictly restricted during crop bloom. State departments recommend seed treatment @ 5 g/kg seed to protect early seedlings.'
    ]
  }
];

export const CROP_PATHOGEN_GENES: PlantPathogenGene[] = [
  {
    uniprotId: 'Q93XG2',
    entryName: 'LR34_WHEAT',
    proteinName: 'Pleiotropic ABC Transporter ATP-binding Cassette (Lr34 / Yr18 / Sr57)',
    geneName: 'Lr34',
    organism: 'Triticum aestivum (Wheat)',
    sequenceLength: 1401,
    functionSummary: 'Encodes an ABCG-type transporter that confers durable, non-race-specific, slow-rusting adult plant resistance against three devastating wheat biotrophic fungi: Stripe Rust (Puccinia striiformis), Leaf Rust (Puccinia triticina), and Powdery Mildew (Blumeria graminis).',
    resistanceMechanism: 'Induces leaf tip necrosis (Ltn1), enhances basal callose deposition, and regulates lipid/abscisic acid transport, restricting fungal haustoria proliferation without hypersensitive cell death.',
    targetCrop: 'Wheat',
    associatedDisease: 'Yellow/Stripe Rust & Leaf Rust'
  },
  {
    uniprotId: 'P05068',
    entryName: 'CRY1A_BACTH',
    proteinName: 'Pesticidal crystal protein Cry1Ac (Delta-endotoxin)',
    geneName: 'cry1Ac',
    organism: 'Bacillus thuringiensis subsp. kurstaki',
    sequenceLength: 1178,
    functionSummary: 'Forms bipyramidal crystal inclusions during sporulation. In the alkaline midgut of lepidopteran larvae (bollworms), it is solubilized and cleaved by midgut proteases into an activated 60-kDa toxin.',
    resistanceMechanism: 'Binds with high affinity to cadherin and aminopeptidase-N receptors on the midgut microvillar membrane, forming cation-permeable lytic pores that disrupt osmotic equilibrium, paralyzing larval digestion.',
    targetCrop: 'Bt Cotton / Chickpea',
    associatedDisease: 'Pink Bollworm (Pectinophora gossypiella) & American Bollworm (Helicoverpa armigera)'
  },
  {
    uniprotId: 'Q9SLF9',
    entryName: 'PITA_ORYSJ',
    proteinName: 'Disease resistance protein Pi-ta (NLR receptor)',
    geneName: 'Pi-ta',
    organism: 'Oryza sativa subsp. japonica (Rice)',
    sequenceLength: 928,
    functionSummary: 'Nucleotide-binding site leucine-rich repeat (NBS-LRR) intracellular immune receptor recognizing the AVR-Pita metalloprotease effector from the blast fungus Magnaporthe oryzae.',
    resistanceMechanism: 'Direct physical interaction between the Pi-ta LRD domain and AVR-Pita triggers rapid hypersensitive response (HR), oxidative burst, and phytoalexin synthesis, halting blast lesion expansion.',
    targetCrop: 'Paddy / Rice',
    associatedDisease: 'Rice Leaf & Neck Blast (Magnaporthe oryzae)'
  },
  {
    uniprotId: 'A0A0B4J1V9',
    entryName: 'ALTS1_ALTSO',
    proteinName: 'Polyketide synthase Alt1 (Alternariol Biosynthesis)',
    geneName: 'alt1',
    organism: 'Alternaria solani',
    sequenceLength: 2145,
    functionSummary: 'Iterative type I polyketide synthase responsible for synthesizing alternariol (AOH) and alternariol monomethyl ether (AME), key phytotoxins causing chlorosis and necrotic concentric rings in solanaceous leaves.',
    resistanceMechanism: 'Phytotoxin induces reactive oxygen species (ROS) in host mesophyll cells and disrupts thylakoid membranes, accelerating leaf senescence to facilitate fungal necrotrophic entry.',
    targetCrop: 'Tomato / Potato',
    associatedDisease: 'Early Blight (Alternaria solani)'
  }
];

export const PEER_REVIEWED_AGRI_PAPERS: AgriSciencePaper[] = [
  {
    id: 'paper-1',
    title: 'Deployment of Lr34/Yr18 multi-pathogen resistance gene in Indian wheat breeding programs for sustainable rust immunity',
    authors: ['Singh, G.', 'Kaur, J.', 'Sharma, P.', 'Rewal, H. S.'],
    journal: 'Indian Journal of Agricultural Sciences (ICAR)',
    year: 2025,
    doi: '10.56093/ijas.v95i2.148291',
    abstract: 'Field evaluations across 12 agro-climatic zones in the Indo-Gangetic Plains demonstrated that varieties harboring the Lr34/Yr18 adult plant resistance locus maintained severe stripe rust (Puccinia striiformis) coefficient of infection below 10, compared to 85 in susceptible checks, reducing chemical fungicide sprays by 60%.',
    crop: 'Wheat',
    category: 'Genetic Resistance',
    url: 'https://doi.org/10.56093/ijas.v95i2.148291'
  },
  {
    id: 'paper-2',
    title: 'Efficacy of bi-directional integrated pest management against Pink Bollworm (Pectinophora gossypiella) in transgenic Bt cotton',
    authors: ['Sen, A.', 'Kranthi, S.', 'Patil, S. B.', 'Venkatesh, K.'],
    journal: 'Journal of Economic Entomology & ICAR-CICR Technical Bulletin',
    year: 2024,
    doi: '10.1093/jee/toae088',
    abstract: 'Field trials conducted in Vidarbha, Maharashtra revealed that combining pheromone mating disruption (SPLAT PBW) with 5% Neem Seed Kernel Extract (NSKE) at 60-75 days after sowing reduced green boll damage by 74.2% while preserving predatory chrysopids and geocorid bugs.',
    crop: 'Cotton',
    category: 'IPM Biological Control',
    url: 'https://doi.org/10.1093/jee/toae088'
  },
  {
    id: 'paper-3',
    title: 'Comparative bio-efficacy of triazole fungicides versus biological consortia in controlling Alternaria leaf blight of tomato',
    authors: ['Sharma, R. M.', 'Deshmukh, V.', 'Gupta, S. K.'],
    journal: 'Pest Management in Horticultural Ecosystems',
    year: 2025,
    doi: '10.5958/0974-4541.2025.00012.3',
    abstract: 'Alternating application of Mancozeb 75% WP (0.2%) with Trichoderma harzianum bio-agent at 10-day intervals suppressed foliar disease severity by 68.4% and boosted fruit yield to 34.2 t/ha with zero detectable chemical residue on harvested tomatoes.',
    crop: 'Tomato',
    category: 'Chemical Efficacy',
    url: 'https://doi.org/10.5958/0974-4541.2025.00012.3'
  }
];
