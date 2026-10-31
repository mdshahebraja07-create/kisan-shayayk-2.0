import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FlaskConical,
  Dna,
  BookOpen,
  Search,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';
import { POPULAR_AGROCHEMICALS, CROP_PATHOGEN_GENES, PEER_REVIEWED_AGRI_PAPERS } from '../config/scienceData';
import { AgrochemicalCompound, PlantPathogenGene, AgriSciencePaper } from '../types/science';
import { LanguageConfig } from '../types/languages';

interface BioScienceLabProps {
  currentLanguage: LanguageConfig;
  onAskChemicalQuery: (prompt: string) => void;
}

export const BioScienceLab: React.FC<BioScienceLabProps> = ({
  currentLanguage,
  onAskChemicalQuery,
}) => {
  const [activeTab, setActiveTab] = useState<'chemicals' | 'genomics' | 'literature'>('chemicals');
  const [selectedChemical, setSelectedChemical] = useState<AgrochemicalCompound>(POPULAR_AGROCHEMICALS[0]);
  const [selectedGene, setSelectedGene] = useState<PlantPathogenGene>(CROP_PATHOGEN_GENES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredChemicals = POPULAR_AGROCHEMICALS.filter((chem) => {
    if (categoryFilter !== 'all' && chem.category !== categoryFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        chem.name.toLowerCase().includes(q) ||
        chem.targetPathogensOrPests.some((p) => p.toLowerCase().includes(q)) ||
        chem.modeOfAction.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-800/40">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 flex items-center space-x-1.5 backdrop-blur-xs">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Bio-Agricultural Science & Chemical Intelligence</span>
            </span>
            <span className="text-xs text-emerald-200/90 font-mono">
              PUBCHEM • UNIPROT • ICAR RESEARCH
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Agricultural Biochemistry & Pathogen Genomics Lab
          </h1>
          <p className="text-sm text-emerald-100/90 leading-relaxed">
            Verify active ingredient chemical structures, FRAC/IRAC modes of action, WHO toxicity classifications, resistance genes (e.g. Lr34, Pi-ta), and peer-reviewed field trials for safe, sustainable crop protection.
          </p>
        </div>

        {/* Ambient floating motes */}
        <div className="absolute top-4 right-1/4 w-3 h-3 rounded-full bg-teal-400/30 blur-2xs animate-pollen-1 pointer-events-none" />
      </div>

      {/* Main Tab Switcher */}
      <div className="flex items-center space-x-2 border-b border-gray-200 pb-3 text-sm font-bold">
        <button
          onClick={() => setActiveTab('chemicals')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer ${
            activeTab === 'chemicals'
              ? 'bg-emerald-700 text-white shadow-md'
              : 'text-gray-600 hover:text-emerald-900 hover:bg-emerald-50'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Agrochemicals & Biopesticides (PubChem)</span>
        </button>

        <button
          onClick={() => setActiveTab('genomics')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer ${
            activeTab === 'genomics'
              ? 'bg-emerald-700 text-white shadow-md'
              : 'text-gray-600 hover:text-emerald-900 hover:bg-emerald-50'
          }`}
        >
          <Dna className="w-4 h-4" />
          <span>Crop Resistance Genes & Pathogens (UniProt)</span>
        </button>

        <button
          onClick={() => setActiveTab('literature')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl transition-all cursor-pointer ${
            activeTab === 'literature'
              ? 'bg-emerald-700 text-white shadow-md'
              : 'text-gray-600 hover:text-emerald-900 hover:bg-emerald-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Peer-Reviewed Agronomy Papers (ICAR / PubMed)</span>
        </button>
      </div>

      {/* 1. AGROCHEMICALS & BIOPESTICIDES TAB */}
      {activeTab === 'chemicals' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2 w-full sm:w-80">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search compound, disease, or mode of action..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
              {['all', 'Fungicide', 'Bio-Pesticide', 'Insecticide'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-emerald-700 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat === 'all' ? 'All Classes' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Master-Detail Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Compound Selector Cards (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-bold text-gray-900 text-sm">
                Chemical Compounds ({filteredChemicals.length})
              </h3>

              <div className="space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
                {filteredChemicals.map((chem) => {
                  const isSelected = selectedChemical.cid === chem.cid;
                  return (
                    <div
                      key={chem.cid}
                      onClick={() => setSelectedChemical(chem)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs'
                          : 'bg-white border-gray-200 hover:border-emerald-300 hover:bg-gray-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-base text-gray-900">
                          {chem.name}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            chem.category === 'Bio-Pesticide'
                              ? 'bg-green-100 text-green-800'
                              : chem.category === 'Fungicide'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {chem.category}
                        </span>
                      </div>

                      <p className="font-mono text-xs text-emerald-800 mt-1">
                        CID: {chem.cid} • {chem.molecularFormula} ({chem.molecularWeight} g/mol)
                      </p>

                      <p className="text-xs text-gray-500 truncate mt-1">
                        Targets: {chem.targetPathogensOrPests.join(', ')}
                      </p>

                      <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-600">
                        <span>Pre-Harvest: {chem.preHarvestIntervalDays} days</span>
                        <span className="font-semibold text-gray-800">{chem.whoToxicityClass.split(' ')[0]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Compound Chemical Dossier (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h2 className="text-2xl font-black text-gray-900">
                        {selectedChemical.name}
                      </h2>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {selectedChemical.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-mono mt-1">
                      PubChem CID: {selectedChemical.cid} • Formula: {selectedChemical.molecularFormula}
                    </p>
                  </div>

                  <a
                    href={`https://pubchem.ncbi.nlm.nih.gov/compound/${selectedChemical.cid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold self-start sm:self-auto transition-colors"
                  >
                    <span>View in PubChem</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* 2D Structure Diagram & Physicochemical Properties */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col items-center justify-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      2D Chemical Structure (PubChem PUG REST)
                    </span>
                    <img
                      src={selectedChemical.image2dUrl}
                      alt={selectedChemical.name}
                      className="w-48 h-48 object-contain mix-blend-multiply"
                    />
                    <span className="text-[10px] font-mono text-gray-400 mt-2 truncate max-w-full">
                      MW: {selectedChemical.molecularWeight} g/mol
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                      Calculated Physicochemical Properties
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="text-gray-500 block">XLogP (Lipophilicity):</span>
                        <span className="font-bold text-gray-900">{selectedChemical.xLogP ?? 'N/A'}</span>
                      </div>
                      <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="text-gray-500 block">TPSA (Polar Surface):</span>
                        <span className="font-bold text-gray-900">{selectedChemical.tpsa ?? 'N/A'} Å²</span>
                      </div>
                      <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="text-gray-500 block">H-Bond Donors:</span>
                        <span className="font-bold text-gray-900">{selectedChemical.hBondDonorCount ?? 0}</span>
                      </div>
                      <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="text-gray-500 block">Rotatable Bonds:</span>
                        <span className="font-bold text-gray-900">{selectedChemical.rotatableBondCount ?? 0}</span>
                      </div>
                    </div>

                    <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-gray-500 block text-[10px]">Canonical SMILES:</span>
                      <span className="font-mono text-[10px] text-gray-800 break-all select-all">
                        {selectedChemical.canonicalSmiles}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mode of Action & Biological Targets */}
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-2">
                  <h4 className="font-bold text-emerald-950 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Mode of Action (Biochemical Target)</span>
                  </h4>
                  <p className="text-emerald-900 leading-relaxed font-medium">
                    {selectedChemical.modeOfAction}
                  </p>
                  <div className="pt-1 text-[11px] text-emerald-800">
                    <span className="font-bold">Target Pathogens / Insects: </span>
                    <span>{selectedChemical.targetPathogensOrPests.join(' • ')}</span>
                  </div>
                </div>

                {/* WHO Toxicity & Safe Application Rules */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1.5">
                    <span className="font-bold text-amber-950 flex items-center space-x-1">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>WHO Toxicity Classification</span>
                    </span>
                    <p className="font-extrabold text-amber-900">{selectedChemical.whoToxicityClass}</p>
                    <p className="text-[11px] text-amber-800">
                      Mandatory Pre-Harvest Interval (PHI): <span className="font-bold">{selectedChemical.preHarvestIntervalDays} days</span>
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1.5">
                    <span className="font-bold text-gray-900 block">Personal Protection & Farm Safety</span>
                    <ul className="list-disc pl-4 space-y-0.5 text-gray-600 text-[11px]">
                      {selectedChemical.safetyPrecautions.slice(0, 3).map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* ICAR Official Packages of Practices */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-1.5">
                  <h4 className="font-bold text-gray-900">
                    ICAR & State Agricultural University Guidelines:
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-gray-700">
                    {selectedChemical.icarAdvisories.map((adv, i) => (
                      <li key={i}>{adv}</li>
                    ))}
                  </ul>
                </div>

                {/* Ask AI Button */}
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() =>
                      onAskChemicalQuery(
                        `What are the verified ICAR dosage, water dilution, and safety guidelines for applying ${selectedChemical.name} in Indian farming?`
                      )
                    }
                    className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center space-x-2 cursor-pointer"
                  >
                    <span>Ask AI About {selectedChemical.name} Dosage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CROP PATHOGEN GENOMICS TAB */}
      {activeTab === 'genomics' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-extrabold text-gray-900 text-lg flex items-center space-x-2">
                <Dna className="w-5 h-5 text-emerald-600" />
                <span>Crop Disease Resistance Genes & Pathogen Virulence Determinants</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Integrated from UniProtKB database for molecular plant breeding and genetic immunity
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CROP_PATHOGEN_GENES.map((gene) => (
                <div
                  key={gene.uniprotId}
                  className="p-5 rounded-2xl border border-gray-200 hover:border-emerald-400 bg-white hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2 text-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono">
                          UniProt: {gene.uniprotId}
                        </span>
                        <h4 className="font-bold text-gray-900 text-base mt-1.5">
                          {gene.geneName} • {gene.entryName}
                        </h4>
                        <p className="text-[11px] text-gray-500 italic">
                          Organism: {gene.organism}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-800 font-medium leading-relaxed">
                      {gene.proteinName}
                    </p>

                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1">
                      <p className="text-gray-700 leading-relaxed text-[11px]">
                        {gene.functionSummary}
                      </p>
                    </div>

                    <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100 text-[11px] space-y-0.5">
                      <span className="font-bold text-emerald-950 block">Resistance Mechanism:</span>
                      <p className="text-emerald-900 leading-relaxed">{gene.resistanceMechanism}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-mono text-[11px]">
                      Length: {gene.sequenceLength} aa
                    </span>
                    <a
                      href={`https://www.uniprot.org/uniprotkb/${gene.uniprotId}/entry`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-emerald-700 hover:underline font-bold"
                    >
                      <span>UniProt Entry</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. PEER-REVIEWED AGRONOMY PAPERS TAB */}
      {activeTab === 'literature' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-extrabold text-gray-900 text-lg flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <span>ICAR & Agricultural University Peer-Reviewed Field Trials</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Empirical scientific evaluations of IPM bio-control, chemical efficacy, and crop genetics
              </p>
            </div>

            <div className="space-y-4">
              {PEER_REVIEWED_AGRI_PAPERS.map((paper) => (
                <div
                  key={paper.id}
                  className="p-5 rounded-2xl border border-gray-200 hover:border-emerald-300 bg-white hover:bg-emerald-50/20 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                        {paper.category} • {paper.crop}
                      </span>
                      <h4 className="font-bold text-gray-900 text-base mt-1.5 leading-snug">
                        {paper.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {paper.authors.join(', ')} • <span className="font-semibold text-gray-700">{paper.journal}</span> ({paper.year})
                      </p>
                    </div>

                    {paper.doi && (
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 shrink-0 transition-colors"
                        title="Read publication"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <p className="text-xs text-gray-700 leading-relaxed bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="font-bold text-gray-900">Abstract Summary: </span>
                    {paper.abstract}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
