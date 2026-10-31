import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scan, Eye, Activity, Sparkles, Layers, ShieldCheck, ZoomIn, Info } from 'lucide-react';

interface BoundingBox {
  id: string;
  x: number; // percentage
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
  severity: 'Critical' | 'Warning' | 'Healthy';
  notes: string;
}

interface CropDiagnosticScannerProps {
  imageSrc: string;
  cropName: string;
  isScanning?: boolean;
  boundingBoxes?: BoundingBox[];
  onSelectBox?: (box: BoundingBox) => void;
}

const DEFAULT_BOUNDING_BOXES: BoundingBox[] = [
  {
    id: 'box-1',
    x: 28,
    y: 35,
    width: 32,
    height: 28,
    label: 'Target-like Foliar Lesion (Concentric Rings)',
    confidence: 94,
    severity: 'Critical',
    notes: 'Classic Alternaria / Cercospora fungal concentric zonation. Spores spreading in high humidity.',
  },
  {
    id: 'box-2',
    x: 64,
    y: 22,
    width: 24,
    height: 22,
    label: 'Marginal Chlorosis (Yellow Halo)',
    confidence: 89,
    severity: 'Warning',
    notes: 'Chlorophyll degradation indicating early pathogen invasion into adjacent healthy tissue.',
  },
  {
    id: 'box-3',
    x: 12,
    y: 68,
    width: 26,
    height: 20,
    label: 'Healthy Green Tissue (Baseline)',
    confidence: 98,
    severity: 'Healthy',
    notes: 'Vigorous mesophyll cells with standard photosynthetic reflectance.',
  },
];

export const CropDiagnosticScanner: React.FC<CropDiagnosticScannerProps> = ({
  imageSrc,
  cropName,
  isScanning = false,
  boundingBoxes = DEFAULT_BOUNDING_BOXES,
  onSelectBox,
}) => {
  const [filterMode, setFilterMode] = useState<'rgb' | 'ndvi' | 'edges'>('rgb');
  const [activeBox, setActiveBox] = useState<BoundingBox | null>(null);
  const [showHUD, setShowHUD] = useState(true);

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gray-950 border border-emerald-500/30 shadow-2xl group select-none">
      {/* Top HUD Bar */}
      <div className="absolute top-0 inset-x-0 z-30 p-3 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-xs text-white backdrop-blur-2xs">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold">AI SCANNER • {cropName.toUpperCase()}</span>
          </div>
          <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">
            RES: 4K OPTICAL • NIR MULTISPECTRAL
          </span>
        </div>

        {/* Diagnostic Layer Mode Switches */}
        <div className="flex items-center space-x-1 bg-black/60 p-1 rounded-xl border border-white/10 text-[10px]">
          <button
            onClick={() => setFilterMode('rgb')}
            className={`px-2 py-0.5 rounded-lg font-bold transition-all ${
              filterMode === 'rgb'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Visual RGB
          </button>
          <button
            onClick={() => setFilterMode('ndvi')}
            className={`px-2 py-0.5 rounded-lg font-bold transition-all ${
              filterMode === 'ndvi'
                ? 'bg-purple-600 text-white shadow-2xs'
                : 'text-gray-400 hover:text-white'
            }`}
            title="Simulated Normalized Difference Vegetation Index (Chlorophyll Stress)"
          >
            NDVI Heatmap
          </button>
          <button
            onClick={() => setFilterMode('edges')}
            className={`px-2 py-0.5 rounded-lg font-bold transition-all ${
              filterMode === 'edges'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'text-gray-400 hover:text-white'
            }`}
            title="Cellular Micro-Texture & Spore Detection"
          >
            Cellular Edges
          </button>
        </div>
      </div>

      {/* Main Image Display Container with Motion Animation */}
      <div className="relative w-full aspect-16/10 max-h-[440px] overflow-hidden flex items-center justify-center bg-black">
        {/* Base Image with Animated Mode Filters */}
        <motion.img
          src={imageSrc}
          alt={cropName}
          className={`w-full h-full object-cover transition-all duration-700 ${
            filterMode === 'ndvi'
              ? 'brightness-125 contrast-150 hue-rotate-90 saturate-200'
              : filterMode === 'edges'
              ? 'contrast-200 saturate-50 invert brightness-90'
              : 'brightness-100'
          }`}
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        {/* Simulated Thermal / NDVI Color Overlay */}
        {filterMode === 'ndvi' && (
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-red-500/20 to-emerald-400/30 mix-blend-color-burn pointer-events-none" />
        )}

        {/* Optical Grid Lines Overlay */}
        {showHUD && (
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] bg-[size:40px_40px]" />
        )}

        {/* Laser Scanning Beam (Continuous Vertical Sweep) */}
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_3px_rgba(52,211,153,0.8)] animate-scanline pointer-events-none z-20">
          <div className="w-full h-24 -mt-24 bg-gradient-to-t from-emerald-500/20 to-transparent pointer-events-none" />
        </div>

        {/* Targeting Reticles / Bounding Boxes */}
        {boundingBoxes.map((box) => {
          const isSelected = activeBox?.id === box.id;
          const borderColor =
            box.severity === 'Critical'
              ? 'border-red-400 text-red-300'
              : box.severity === 'Warning'
              ? 'border-amber-400 text-amber-300'
              : 'border-emerald-400 text-emerald-300';

          const bgColor =
            box.severity === 'Critical'
              ? 'bg-red-950/40'
              : box.severity === 'Warning'
              ? 'bg-amber-950/40'
              : 'bg-emerald-950/40';

          return (
            <motion.div
              key={box.id}
              onClick={() => {
                setActiveBox(isSelected ? null : box);
                if (onSelectBox) onSelectBox(box);
              }}
              style={{
                left: `${box.x}%`,
                top: `${box.y}%`,
                width: `${box.width}%`,
                height: `${box.height}%`,
              }}
              className={`absolute cursor-pointer border-2 ${borderColor} ${bgColor} rounded-xl transition-all duration-300 z-20 ${
                isSelected ? 'ring-4 ring-white/50 scale-102' : 'hover:scale-101'
              }`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Corner targeting brackets */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-white" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-white" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-white" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-white" />

              {/* Tag Pill */}
              <div
                className={`absolute -top-6 left-0 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-tight whitespace-nowrap backdrop-blur-md shadow-md ${
                  box.severity === 'Critical'
                    ? 'bg-red-600 text-white'
                    : box.severity === 'Warning'
                    ? 'bg-amber-600 text-white'
                    : 'bg-emerald-700 text-white'
                }`}
              >
                {box.confidence}% • {box.label.slice(0, 22)}...
              </div>

              {/* Center crosshair */}
              <div className="absolute inset-0 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity">
                <div className="w-3 h-3 rounded-full border border-current" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Box Diagnostic Inspector Drawer */}
      <AnimatePresence>
        {activeBox && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="p-4 bg-gradient-to-r from-gray-900 to-emerald-950 border-t border-emerald-500/30 text-white text-xs space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldCheck
                  className={`w-4 h-4 ${
                    activeBox.severity === 'Critical'
                      ? 'text-red-400'
                      : activeBox.severity === 'Warning'
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}
                />
                <span className="font-bold text-sm">{activeBox.label}</span>
              </div>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white/10 text-emerald-300">
                Confidence: {activeBox.confidence}%
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed">{activeBox.notes}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Status Bar */}
      <div className="px-4 py-2.5 bg-black/90 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400 font-mono">
        <div className="flex items-center space-x-3">
          <span className="text-emerald-400 flex items-center space-x-1">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>AI VISION ENGINE: ACTIVE</span>
          </span>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span className="hidden sm:inline">LEAD SCIENTIST MODEL: GEMINI-4-ARGON</span>
        </div>
        <span className="text-gray-400 text-[10px]">
          Tap targeting boxes to inspect lesions
        </span>
      </div>
    </div>
  );
};
