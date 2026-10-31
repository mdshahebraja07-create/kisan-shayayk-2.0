/**
 * Speech Recognition & Text-To-Speech Locale & Voice Utility
 * Supports all 22 official Indian languages + Bhojpuri + English
 */

export const LANGUAGE_LOCALE_MAP: Record<string, string> = {
  hi: 'hi-IN',   // Hindi
  bho: 'hi-IN',  // Bhojpuri (Devanagari script, shares phonetic model with Hindi)
  bn: 'bn-IN',   // Bengali
  te: 'te-IN',   // Telugu
  mr: 'mr-IN',   // Marathi
  ta: 'ta-IN',   // Tamil
  gu: 'gu-IN',   // Gujarati
  pa: 'pa-IN',   // Punjabi
  kn: 'kn-IN',   // Kannada
  ml: 'ml-IN',   // Malayalam
  or: 'or-IN',   // Odia
  as: 'as-IN',   // Assamese
  ur: 'ur-IN',   // Urdu
  ma: 'hi-IN',   // Maithili
  sa: 'sa-IN',   // Sanskrit
  ne: 'ne-NP',   // Nepali
  ks: 'ur-IN',   // Kashmiri
  sd: 'sd-IN',   // Sindhi
  kok: 'mr-IN',  // Konkani
  dog: 'hi-IN',  // Dogri
  mni: 'bn-IN',  // Manipuri
  brx: 'as-IN',  // Bodo
  sat: 'hi-IN',  // Santali
  en: 'en-IN',   // Indian English
};

/**
 * Returns BCP-47 locale string for Web Speech API recognition
 */
export function getSpeechRecognitionLocale(code: string): string {
  return LANGUAGE_LOCALE_MAP[code.toLowerCase()] || 'hi-IN';
}

/**
 * Select best available speech synthesis voice for target language
 */
export function getSpeechSynthesisVoice(
  langCode: string,
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const targetLocale = getSpeechRecognitionLocale(langCode).toLowerCase();
  const shortCode = langCode.toLowerCase();

  // 1. Exact BCP-47 match (e.g. hi-IN, te-IN, bn-IN)
  const exactMatch = voices.find(
    (v) => v.lang.toLowerCase() === targetLocale || v.lang.toLowerCase().replace('_', '-') === targetLocale
  );
  if (exactMatch) return exactMatch;

  // 2. Prefix match (e.g. starts with 'hi', 'te', 'bn')
  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(shortCode));
  if (prefixMatch) return prefixMatch;

  // 3. Indian English / Indian regional voice fallback
  const indianFallback = voices.find((v) => v.lang.toLowerCase().includes('in'));
  if (indianFallback) return indianFallback;

  // 4. Default voice
  return voices.find((v) => v.default) || voices[0] || null;
}

/**
 * Clean markdown and technical syntax for natural speech synthesis
 */
export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/[#*_`~]/g, '')               // remove markdown formatting
    .replace(/\n+/g, '. ')                 // replace newlines with natural pauses
    .replace(/https?:\/\/\S+/g, '')        // remove urls
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // unwrap links
    .replace(/\s+/g, ' ')                  // normalize whitespace
    .trim();
}

/**
 * Reliable Speech Synthesis Runner with fallback handling
 */
export function speakText(
  text: string,
  langCode: string,
  options?: {
    volume?: number;
    rate?: number;
    pitch?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
  }
): SpeechSynthesisUtterance | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (options?.onError) {
      options.onError(new Error('SpeechSynthesis is not supported in this browser.'));
    }
    return null;
  }

  try {
    window.speechSynthesis.cancel(); // Stop any pending utterances

    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return null;

    // Split long text into conversational chunks if needed (max ~250 chars)
    const utterance = new SpeechSynthesisUtterance(cleaned.slice(0, 300));
    const targetLocale = getSpeechRecognitionLocale(langCode);
    utterance.lang = targetLocale;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = getSpeechSynthesisVoice(langCode, voices);
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.volume = options?.volume !== undefined ? options.volume : 1.0;
    utterance.rate = options?.rate !== undefined ? options.rate : 0.95;
    utterance.pitch = options?.pitch !== undefined ? options.pitch : 1.0;

    if (options?.onStart) utterance.onstart = options.onStart;
    if (options?.onEnd) utterance.onend = options.onEnd;
    if (options?.onError) utterance.onerror = options.onError;

    window.speechSynthesis.speak(utterance);
    return utterance;
  } catch (err) {
    if (options?.onError) options.onError(err);
    return null;
  }
}
