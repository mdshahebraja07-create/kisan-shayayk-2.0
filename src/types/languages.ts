export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  script: string;
  regions: string[];
  greeting: string;
  transliterationSupported: boolean;
  speechSupported: boolean;
  ttsSupported: boolean;
  status: 'fully_supported' | 'preview_supported';
  quickQuestions: {
    disease: string;
    yellowLeaves: string;
    fertilizer: string;
    pestControl: string;
    sowing: string;
    weather: string;
    schemes: string;
  };
}

export type SupportedLanguageCode =
  | 'hi' // Hindi
  | 'bn' // Bengali
  | 'te' // Telugu
  | 'mr' // Marathi
  | 'ta' // Tamil
  | 'ur' // Urdu
  | 'gu' // Gujarati
  | 'kn' // Kannada
  | 'ml' // Malayalam
  | 'or' // Odia
  | 'pa' // Punjabi
  | 'as' // Assamese
  | 'ma' // Maithili
  | 'sa' // Sanskrit
  | 'ne' // Nepali
  | 'ks' // Kashmiri
  | 'sd' // Sindhi
  | 'kok' // Konkani
  | 'dog' // Dogri
  | 'mni' // Manipuri (Meitei)
  | 'brx' // Bodo
  | 'sat' // Santali
  | 'bho' // Bhojpuri
  | 'en'; // English
