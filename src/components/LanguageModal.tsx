import React, { useState } from 'react';
import { X, Search, Check, Sparkles, Volume2, Globe2 } from 'lucide-react';
import { LanguageConfig } from '../types/languages';
import { ALL_LANGUAGES, POPULAR_LANGUAGE_CODES } from '../config/languages';

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageConfig;
  onSelectLanguage: (lang: LanguageConfig) => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onSelectLanguage,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'popular' | 'voice'>('all');

  if (!isOpen) return null;

  const filteredLanguages = ALL_LANGUAGES.filter((lang) => {
    const matchesSearch =
      lang.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lang.regions.some((r) => r.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;
    if (selectedFilter === 'popular') return POPULAR_LANGUAGE_CODES.includes(lang.code);
    if (selectedFilter === 'voice') return lang.speechSupported;
    return true;
  });

  const handleSelect = (lang: LanguageConfig) => {
    onSelectLanguage(lang);
    onClose();
  };

  const playVoiceGreeting = (e: React.MouseEvent, greeting: string, langCode: string) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(greeting);
      utterance.lang = langCode;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-emerald-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-800 to-green-700 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-xs">
              <Globe2 className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Select Your Language / भाषा चुनें</h2>
              <p className="text-xs text-emerald-100/90">
                All 22 Eighth Schedule Constitutional Languages of India + English Supported
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 bg-emerald-50/50 border-b border-emerald-100 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search language, state, or script (e.g. Hindi, Tamil, Punjab, Devanagari)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-emerald-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-2xs"
            />
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-3 py-1 rounded-full font-medium transition-colors ${
                  selectedFilter === 'all'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-gray-600 hover:bg-emerald-100/60 border border-gray-200'
                }`}
              >
                All 22 Languages ({ALL_LANGUAGES.length})
              </button>
              <button
                onClick={() => setSelectedFilter('popular')}
                className={`px-3 py-1 rounded-full font-medium transition-colors ${
                  selectedFilter === 'popular'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-gray-600 hover:bg-emerald-100/60 border border-gray-200'
                }`}
              >
                Most Spoken
              </button>
              <button
                onClick={() => setSelectedFilter('voice')}
                className={`px-3 py-1 rounded-full font-medium transition-colors ${
                  selectedFilter === 'voice'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-gray-600 hover:bg-emerald-100/60 border border-gray-200'
                }`}
              >
                Voice Enabled
              </button>
            </div>
            <span className="text-gray-500">
              Showing {filteredLanguages.length} languages
            </span>
          </div>
        </div>

        {/* Language Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {filteredLanguages.map((lang) => {
            const isSelected = currentLanguage.code === lang.code;
            return (
              <div
                key={lang.code}
                onClick={() => handleSelect(lang)}
                className={`relative p-3.5 rounded-2xl border cursor-pointer text-left transition-all ${
                  isSelected
                    ? 'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/30 shadow-xs'
                    : 'bg-white border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/30 hover:shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-gray-900 leading-snug">
                      {lang.nativeName}
                    </h3>
                    <div className="flex items-center space-x-1.5 mt-0.5">
                      <span className="text-xs font-semibold text-emerald-800">
                        {lang.name}
                      </span>
                      <span className="text-[10px] text-gray-400">•</span>
                      <span className="text-[10px] text-gray-500 font-mono">
                        {lang.script}
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                {/* Regions */}
                <p className="text-[11px] text-gray-500 mt-2 truncate">
                  {lang.regions.slice(0, 3).join(', ')}
                  {lang.regions.length > 3 ? '...' : ''}
                </p>

                {/* Badges / Voice button */}
                <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    {lang.speechSupported ? (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-green-50 text-green-700 border border-green-200">
                        Speech OK
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
                        Preview
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => playVoiceGreeting(e, lang.greeting, lang.code)}
                    className="p-1 rounded-md text-gray-400 hover:text-emerald-700 hover:bg-emerald-100/60 transition-colors"
                    title={`Listen to greeting in ${lang.name}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Architecture supports adding unlimited regional dialects & vocabulary.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
