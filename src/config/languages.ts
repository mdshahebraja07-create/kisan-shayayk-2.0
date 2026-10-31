import { LanguageConfig } from '../types/languages';

export const ALL_LANGUAGES: LanguageConfig[] = [
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    regions: ['Uttar Pradesh', 'Madhya Pradesh', 'Bihar', 'Rajasthan', 'Haryana', 'Delhi', 'All India'],
    greeting: 'नमस्ते! किसान सहायक AI में आपका स्वागत है। अपनी खेती की समस्या बताएं।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'मेरी फसल में रोग लग गया है, क्या उपाय करें?',
      yellowLeaves: 'फसल की पत्तियां पीली क्यों पड़ रही हैं?',
      fertilizer: 'इस मौसम में कौन सी खाद डालना सही रहेगा?',
      pestControl: 'कीटों से फसल को कैसे बचाएं?',
      sowing: 'बुवाई करने से पहले मुझे किन बातों का ध्यान रखना चाहिए?',
      weather: 'आगामी दिनों का मौसम कैसा रहेगा?',
      schemes: 'मेरे लिए कौन सी सरकारी कृषि योजनाएं उपलब्ध हैं?'
    }
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    script: 'Bengali',
    regions: ['West Bengal', 'Tripura', 'Assam'],
    greeting: 'নমস্কার! কিষাণ সহায়ক এআই-তে স্বাগতম। আপনার চাষের সমস্যা জানান।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'আমার ফসলে রোগ দেখা দিয়েছে। কী করব?',
      yellowLeaves: 'গাছের পাতা হলুদ হয়ে যাচ্ছে কেন?',
      fertilizer: 'কোন সার ব্যবহার করা সবচেয়ে উপযুক্ত?',
      pestControl: 'কীটপতঙ্গ কীভাবে নিয়ন্ত্রণ করব?',
      sowing: 'বীজ বোনার আগে কী জানা প্রয়োজন?',
      weather: 'বর্তমান আবহাওয়া কেমন থাকবে?',
      schemes: 'আমার জন্য কী কী সরকারি কৃষি প্রকল্প আছে?'
    }
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    script: 'Telugu',
    regions: ['Andhra Pradesh', 'Telangana'],
    greeting: 'నమస్కారం! కిసాన్ సహాయక్ AI కి స్వాగతం. మీ వ్యవసాయ సమస్యను చెప్పండి.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'నా పంటకు తెగులు సోకింది, ఏమి చేయాలి?',
      yellowLeaves: 'ఆకులు ఎందుకు పసుపు రంగులోకి మారుతున్నాయి?',
      fertilizer: 'ఏ ఎరువు వాడటం మంచిది?',
      pestControl: 'పురుగుల నివారణ ఎలా చేయాలి?',
      sowing: 'విత్తనాలు నాటే ముందు ఏమి తెలుసుకోవాలి?',
      weather: 'ప్రస్తుత వాతావరణ సమాచారం ఏమిటి?',
      schemes: 'నాకు ఏ ప్రభుత్వ పథకాలు వర్తిస్తాయి?'
    }
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    script: 'Devanagari',
    regions: ['Maharashtra', 'Goa'],
    greeting: 'नमस्कार! किसान सहाय्यक AI मध्ये आपले स्वागत आहे. तुमची शेतीची समस्या सांगा.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'माझ्या पिकावर रोग पडला आहे, काय उपाय करू?',
      yellowLeaves: 'पाने पिवळी का पडत आहेत?',
      fertilizer: 'कोणते खत योग्य ठरेल?',
      pestControl: 'किडींचे नियंत्रण कसे करावे?',
      sowing: 'पेरणीपूर्वी काय काळजी घ्यावी?',
      weather: 'सध्याचे हवामान अंदाज काय आहे?',
      schemes: 'शासनाच्या कोणत्या योजना मला लागू होऊ शकतात?'
    }
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    script: 'Tamil',
    regions: ['Tamil Nadu', 'Puducherry'],
    greeting: 'வணக்கம்! கிசான் சஹாயக் AI-க்கு நல்வரவு. உங்கள் விவசாயப் பிரச்சினையைத் தெரிவிக்கவும்.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'என் பயிரில் நோய் ஏற்பட்டுள்ளது. என்ன செய்வது?',
      yellowLeaves: 'இலைகள் மஞ்சள் நிறமாக மாறுவது ஏன்?',
      fertilizer: 'எந்த உரம் போடுவது நல்லது?',
      pestControl: 'பூச்சிகளை எவ்வாறு கட்டுப்படுத்துவது?',
      sowing: 'விதைப்பதற்கு முன் என்ன தெரிந்து கொள்ள வேண்டும்?',
      weather: 'தற்போதைய வானிலை நிலவரம் என்ன?',
      schemes: 'எனக்கு எந்த அரசுத் திட்டங்கள் பொருந்தும்?'
    }
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    script: 'Gujarati',
    regions: ['Gujarat', 'Daman & Diu'],
    greeting: 'નમસ્તે! કિસાન સહાયક AI માં આપનું સ્વાગત છે. તમારી ખેતીની સમસ્યા જણાવો.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'મારા પાકમાં રોગ આવ્યો છે, શું કરવું?',
      yellowLeaves: 'પાંદડા પીળા કેમ પડી રહ્યા છે?',
      fertilizer: 'કયું ખાતર વાપરવું યોગ્ય રહેશે?',
      pestControl: 'જીવાત નિયંત્રણ કેવી રીતે કરવું?',
      sowing: 'વાવણી પહેલાં શું ધ્યાનમાં રાખવું?',
      weather: 'હવામાનની વર્તમાન સ્થિતિ શું છે?',
      schemes: 'સરકારી સહાય કે યોજનાઓ કઈ મળી શકે?'
    }
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    script: 'Kannada',
    regions: ['Karnataka'],
    greeting: 'ನಮಸ್ಕಾರ! ಕಿಸಾನ್ ಸಹಾಯಕ್ AI ಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಕೃಷಿ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'ನನ್ನ ಬೆಳೆಗೆ ರೋಗ ತಗುಲಿದೆ, ಏನು ಮಾಡಬೇಕು?',
      yellowLeaves: 'ಎಲೆಗಳು ಹಳದಿಯಾಗುತ್ತಿರುವುದು ಏಕೆ?',
      fertilizer: 'ಯಾವ ಗೊಬ್ಬರ ಸೂಕ್ತವಾಗಿದೆ?',
      pestControl: 'ಕೀಟಗಳನ್ನು ನಿಯಂತ್ರಿಸುವುದು ಹೇಗೆ?',
      sowing: 'ಬಿತ್ತನೆ ಮಾಡುವ ಮುನ್ನ ಏನು ಗಮನಿಸಬೇಕು?',
      weather: 'ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಏನು?',
      schemes: 'ನನಗೆ ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಅನ್ವಯಿಸುತ್ತವೆ?'
    }
  },
  {
    code: 'ml',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    script: 'Malayalam',
    regions: ['Kerala', 'Lakshadweep'],
    greeting: 'നമസ്കാരം! കിസാൻ സഹായക് AI-ലേക്ക് സ്വാഗതം. നിങ്ങളുടെ കാർഷിക പ്രശ്നം പറയുക.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'എന്റെ വിളയിൽ രോഗബാധയുണ്ട്, എന്തുചെയ്യണം?',
      yellowLeaves: 'ഇലകൾ മഞ്ഞനിറമാകുന്നത് എന്തുകൊണ്ട്?',
      fertilizer: 'ഏത് വളമാണ് അനുയോജ്യം?',
      pestControl: 'കീടങ്ങളെ എങ്ങനെ നിയന്ത്രിക്കാം?',
      sowing: 'വിത്ത് വിതയ്ക്കുന്നതിന് മുൻപ് എന്തൊക്കെ ശ്രദ്ധിക്കണം?',
      weather: 'ഇപ്പോഴത്തെ കാലാവസ്ഥ വിവരങ്ങൾ എന്തൊക്കെയാണ്?',
      schemes: 'എനിക്ക് ലഭ്യമായ സർക്കാർ കാർഷിക പദ്ധതികൾ ഏവ?'
    }
  },
  {
    code: 'pa',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    script: 'Gurmukhi',
    regions: ['Punjab', 'Haryana', 'Delhi'],
    greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਕਿਸਾਨ ਸਹਾਇਕ AI ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ। ਆਪਣੀ ਖੇਤੀ ਦੀ ਸਮੱਸਿਆ ਦੱਸੋ।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'ਮੇਰੀ ਫ਼ਸਲ ਨੂੰ ਰੋਗ ਲੱਗ ਗਿਆ ਹੈ, ਕੀ ਕਰੀਏ?',
      yellowLeaves: 'ਪੱਤੇ ਪੀਲੇ ਕਿਉਂ ਪੈ ਰਹੇ ਹਨ?',
      fertilizer: 'ਕਿਹੜੀ ਖਾਦ ਪਾਉਣੀ ਢੁਕਵੀਂ ਰਹੇਗੀ?',
      pestControl: 'ਕੀੜਿਆਂ ਤੋਂ ਫ਼ਸਲ ਨੂੰ ਕਿਵੇਂ ਬਚਾਈਏ?',
      sowing: 'ਬਿਜਾਈ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੀਆਂ ਗੱਲਾਂ ਦਾ ਧਿਆਨ ਰੱਖਣਾ ਚਾਹੀਦਾ ਹੈ?',
      weather: 'ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਕੀ ਹੈ?',
      schemes: 'ਕਿਹੜੀਆਂ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਮੇਰੇ ਲਈ ਹਨ?'
    }
  },
  {
    code: 'or',
    name: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    script: 'Odia',
    regions: ['Odisha'],
    greeting: 'ନମସ୍କାର! କିଷାନ ସହାୟକ AI ରେ ଆପଣଙ୍କୁ ସ୍ୱାଗତ। ଆପଣଙ୍କ କୃଷି ସମସ୍ୟା ଜଣାନ୍ତୁ।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'ମୋ ଫସଲରେ ରୋଗ ଲାଗିଛି, କ’ଣ ପ୍ରତିକାର କରିବି?',
      yellowLeaves: 'ଗଛର ପତ୍ର ହଳଦିଆ କାହିଁକି ପଡୁଛି?',
      fertilizer: 'କେଉଁ ଖତ ବ୍ୟବହାର କରିବା ଉଚିତ?',
      pestControl: 'କୀଟନାଶକ ଓ ପୋକ ଦାଉରୁ କିପରି ରକ୍ଷା ପାଇବି?',
      sowing: 'ବିହନ ବୁଣିବା ପୂର୍ବରୁ କ’ଣ ଜାଣିବା ଆବଶ୍ୟକ?',
      weather: 'ଆଗାମୀ ପାଣିପାଗ ସୂଚନା କ’ଣ?',
      schemes: 'ମୋ ପାଇଁ କେଉଁ ସରକାରୀ ଯୋଜନା ଲାଗୁ ହେବ?'
    }
  },
  {
    code: 'as',
    name: 'Assamese',
    nativeName: 'অসমীয়া',
    script: 'Bengali-Assamese',
    regions: ['Assam', 'North East'],
    greeting: 'নমস্কাৰ! কিষাণ সহায়ক AI লৈ স্বাগতম। আপোনাৰ খেতিৰ সমস্যা কওক।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'মোৰ শস্যত বেমাৰ লাগিছে, কি কৰিম?',
      yellowLeaves: 'পাতবোৰ কিয় হালধীয়া পৰিছে?',
      fertilizer: 'কোনটো সাৰ প্ৰয়োগ কৰা উচিত?',
      pestControl: 'কীট-পতংগ কেনেকৈ নিয়ন্ত্ৰণ কৰিব পাৰি?',
      sowing: 'বীজ সিঁচাৰ আগতে কি জনা প্ৰয়োজন?',
      weather: 'বৰ্তমান বতৰৰ তথ্য কি?',
      schemes: 'মোৰ বাবে কি কি চৰকাৰী আঁচনি আছে?'
    }
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    script: 'Perso-Arabic',
    regions: ['Jammu & Kashmir', 'Telangana', 'Uttar Pradesh', 'Bihar', 'Delhi'],
    greeting: 'آداب! کسان سہایک اے آئی میں خوش آمدید۔ اپنی زراعت سے متعلق مسئلہ بیان کریں۔',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'میری فصل میں بیماری لگ گئی ہے، کیا تدبیر کروں؟',
      yellowLeaves: 'پتے پیلے کیوں پڑ رہے ہیں؟',
      fertilizer: 'کونسی کھاد مناسب رہے گی؟',
      pestControl: 'کیڑوں کا تدارک کیسے کریں؟',
      sowing: 'بوائی سے پہلے کن باتوں کا خیال رکھنا ضروری ہے؟',
      weather: 'موجودہ موسم کا احوال کیا ہے؟',
      schemes: 'کونسی سرکاری زرعی اسکیمیں دستیاب ہیں؟'
    }
  },
  {
    code: 'ne',
    name: 'Nepali',
    nativeName: 'नेपाली',
    script: 'Devanagari',
    regions: ['Sikkim', 'West Bengal', 'Uttarakhand', 'Assam'],
    greeting: 'नमस्ते! किसान सहायक AI मा स्वागत छ। आफ्नो खेतीको समस्या बताउनुहोस्।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'मेरो बालीमा रोग लागेको छ, के गर्ने?',
      yellowLeaves: 'पातहरू किन पहेँलो भइरहेका छन्?',
      fertilizer: 'कुन मल हाल्नु उपयुक्त हुन्छ?',
      pestControl: 'कीरा कसरी नियन्त्रण गर्ने?',
      sowing: 'बीउ छर्नु अघि के ध्यान दिनुपर्छ?',
      weather: 'मौसमको हाल कस्तो छ?',
      schemes: 'कुन-कुन सरकारी योजनाहरू उपलब्ध छन्?'
    }
  },
  {
    code: 'ks',
    name: 'Kashmiri',
    nativeName: 'کٲشُر / कॉशुर',
    script: 'Perso-Arabic / Devanagari',
    regions: ['Jammu & Kashmir'],
    greeting: 'آداب! کسان سہایک AI منز خوش آمدید۔ پنن زمیندٲری مسلہ ونیو۔',
    transliterationSupported: true,
    speechSupported: false,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'میٲنی فصلس منز چھےٚ بؠمارِ، کؠاہ کرُن؟',
      yellowLeaves: 'پنہٕ کیازِ چھِ لؠدرٕ گژھان؟',
      fertilizer: 'کۆس کھاد لاگن چھُ ٹھیٖک؟',
      pestControl: 'کیٖمؠن نش کِتھ پٲٹھۍ بچاو کۆرُن؟',
      sowing: 'بیاول تراونہٕ برونٛٹھ کؠاہ زانُن ضروری چھُ؟',
      weather: 'موسمچ کؠاہ خبر چھےٚ؟',
      schemes: 'سرکٲری کسان سکیمہٕ کؠاہ چھِ؟'
    }
  },
  {
    code: 'sa',
    name: 'Sanskrit',
    nativeName: 'संस्कृतम्',
    script: 'Devanagari',
    regions: ['Pan-India Scholar & Heritage Centres', 'Uttarakhand'],
    greeting: 'नमो नमः! किसान सहायक कृत्रिम-बुद्धौ स्वागतम्। भवतः कृषिकार्यसमस्यां वदतु।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'मम सस्ये रोगः जातः, किं कर्तव्यम्?',
      yellowLeaves: 'पत्राणि पीतानि किमर्थं भवन्ति?',
      fertilizer: 'किं सस्यपोषकम् उचितं स्यात्?',
      pestControl: 'कीटनियन्त्रणं कथं कार्यम्?',
      sowing: 'बीजवापनात् पूर्वं किं ज्ञातव्यम्?',
      weather: 'ऋतुमानस्य स्थितिः का?',
      schemes: 'काः सर्वकारीय-कृषियोजनाः उपलभ्यन्ते?'
    }
  },
  {
    code: 'sd',
    name: 'Sindhi',
    nativeName: 'سنڌي / सिन्धी',
    script: 'Perso-Arabic / Devanagari',
    regions: ['Gujarat', 'Maharashtra', 'Rajasthan'],
    greeting: 'سلام! ڪسان سھائڪ AI ۾ ڀلي ڪري آيا. پنھنجي زراعت جو مسئلو ٻڌايو.',
    transliterationSupported: true,
    speechSupported: false,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'منهنجي فصل ۾ بيماري آهي، ڇا ڪجي؟',
      yellowLeaves: 'پن پيلا ڇو پيا ٿين؟',
      fertilizer: 'ڪهڙي ڀاڻ وجهڻ مناسب آهي؟',
      pestControl: 'ڪيڙن کان بچاءُ ڪيئن ڪجي؟',
      sowing: 'پوکي کان اڳ ڇا ڄاڻڻ گهرجي؟',
      weather: 'موسم جو احوال ڇا آهي؟',
      schemes: 'ڪهڙيون سرڪاري اسڪيمون فائديمند آهن؟'
    }
  },
  {
    code: 'kok',
    name: 'Konkani',
    nativeName: 'कोंकणी',
    script: 'Devanagari / Roman',
    regions: ['Goa', 'Maharashtra', 'Karnataka'],
    greeting: 'नमस्कार! किसान सहाय्यक AI चेर तुमकां येवकार. तुमी शेतकामाची अडचण सांगात.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'म्हाज्या पिकाक रोग लागला, कितें करूं?',
      yellowLeaves: 'पानां हळडुवीं कित्याक पडटात?',
      fertilizer: 'खंयचें सारें योग्य थरतलें?',
      pestControl: 'किडींचें नियंत्रण कशें करचें?',
      sowing: 'रोवपा पयलीं कितें खबर आसपाक जाय?',
      weather: 'हवामानाचो अदमास कितें आसा?',
      schemes: 'सरकारी येवजण्यो खंयच्यो आसात?'
    }
  },
  {
    code: 'dog',
    name: 'Dogri',
    nativeName: 'डोगरी',
    script: 'Devanagari',
    regions: ['Jammu & Kashmir', 'Himachal Pradesh', 'Punjab'],
    greeting: 'नमस्ते! किसान सहायक AI च थुआढ़ा सुआगत ऐ। अपनी खेती बाड़ी दी समस्सा दस्सो।',
    transliterationSupported: true,
    speechSupported: false,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'मेरी फसले गी रोग लग्गी गेआ, की करचे?',
      yellowLeaves: 'पत्ते पीले केईं पौंदे न?',
      fertilizer: 'केह्ड़ी खाद ठीक रौह्ग?',
      pestControl: 'कीड़े थमां कीयां बचाईए?',
      sowing: 'बीजने शा पैह्ले की पता होना चाहिदा?',
      weather: 'मौसम दी ताजा खबर की ऐ?',
      schemes: 'सरकारी स्कीमां केह्ड़ियां न?'
    }
  },
  {
    code: 'mni',
    name: 'Manipuri (Meitei)',
    nativeName: 'মৈতৈলোন্',
    script: 'Meitei Mayek / Bengali',
    regions: ['Manipur', 'Assam', 'Tripura'],
    greeting: 'খোৰুমজৰি! কিসান সহায়ক AI দা তরাম্না ওকচরি। অদোমগী লৌমী-শীংমীগী ৱাফম ফোংদোকপীয়ু।',
    transliterationSupported: true,
    speechSupported: false,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'ঐগী পাম্বীদ লাইনা থোক্লে, করি তৌগদগে?',
      yellowLeaves: 'মনাশিং করম্না ঙাংলকপনো?',
      fertilizer: 'করম্বা হার শীজিন্নবা ফগনি?',
      pestControl: 'তিল-কাং করম্না ঙাকথোক্কনি?',
      sowing: 'মরু হুনদ্রিঙৈদা করি খঙবা দরকার লৈবগে?',
      weather: 'হৌজিক নোং-চিংগী ফীভম করম্না লৈরি?',
      schemes: 'লৌমীগীদমক লৈঙাক্কী স্কিম করি করি লৈরি?'
    }
  },
  {
    code: 'brx',
    name: 'Bodo',
    nativeName: 'बड़ो',
    script: 'Devanagari',
    regions: ['Assam (Bodoland)', 'West Bengal', 'Meghalaya'],
    greeting: 'खुलुमबाय! किसान सहायक AI आव बरायबाय। नोंथांनि आबादनि खौरां फोरमाय।',
    transliterationSupported: true,
    speechSupported: false,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'आंनि फसलनि बेरामा जादों, मा खालामगोन?',
      yellowLeaves: 'बिलाइफोरा मानो गोमो जादों?',
      fertilizer: 'मा सार होनाया मोजां जागोन?',
      pestControl: 'एनज्र’फोरखौ बोरै हमथानो?',
      sowing: 'आबाद बानायनायनि सिगां मा मिथिनि गोनां?',
      weather: 'दा साननि बोथोरनि खौरां मा?',
      schemes: 'सोरखारनि मा मा आबादनि बिथांखि दं?'
    }
  },
  {
    code: 'sat',
    name: 'Santali',
    nativeName: 'संताली / ᱥᱟᱱᱛᱟᱲᱤ',
    script: 'Ol Chiki / Devanagari',
    regions: ['Jharkhand', 'West Bengal', 'Odisha', 'Bihar'],
    greeting: 'ᱡᱚᱦᱟᱨ! ᱠᱤᱥᱟᱱ ᱥᱟᱦᱟᱭᱟᱠ AI ᱨᱮ ᱥᱟᱹᱜᱩᱱ ᱫᱟᱨᱟᱢ। ᱟᱢᱟᱜ ᱪᱟᱥ-ᱵᱟᱥ ᱨᱮᱱᱟᱜ ᱮᱴᱠᱮᱴᱚᱬᱮ ᱞᱟᱹᱭ ᱢᱮ।',
    transliterationSupported: true,
    speechSupported: false,
    ttsSupported: false,
    status: 'preview_supported',
    quickQuestions: {
      disease: 'ᱤᱧᱟᱜ ᱪᱟᱥ ᱨᱮ ᱨᱩᱣᱟᱹ ᱞᱟᱜᱟᱣ ᱟᱠᱟᱱᱟ, ᱪᱮᱫ ᱤᱧ ᱪᱤᱠᱟᱹᱭᱟ?',
      yellowLeaves: 'ᱥᱟᱠᱟᱢ ᱪᱮᱫᱟᱜ ᱥᱟᱥᱟᱝᱚᱜ ᱠᱟᱱᱟ?',
      fertilizer: 'ᱚᱠᱟ ᱥᱟᱨ ᱞᱟᱜᱟᱣ ᱵᱷᱟᱹᱜᱤ ᱦᱩᱭᱩᱜᱼᱟ?',
      pestControl: 'ᱛᱤᱡᱩ ᱠᱷᱚᱱ ᱪᱮᱫ ᱞᱮᱠᱟᱛᱮ ᱪᱟᱥ ᱵᱟᱧᱪᱟᱣᱟ?',
      sowing: 'ᱤᱛᱟᱹ ᱮᱨ ᱞᱟᱦᱟᱨᱮ ᱪᱮᱫ ᱵᱟᱰᱟᱭ ᱞᱟᱹᱠᱛᱤᱭᱟ?',
      weather: 'ᱱᱤᱛᱚᱜ ᱦᱚᱭ-ᱦᱤᱥᱤᱫ ᱨᱮᱱᱟᱜ ᱦᱟᱞᱚᱛ ᱪᱮᱫ ᱞᱮᱠᱟ?',
      schemes: 'ᱥᱚᱨᱠᱟᱨᱤ ᱪᱟᱥ ᱡᱚᱡᱚᱱᱟ ᱪᱮᱫ-ᱪᱮᱫ ᱢᱮᱱᱟᱜᱼᱟ?'
    }
  },
  {
    code: 'ma',
    name: 'Maithili',
    nativeName: 'मैथिली',
    script: 'Devanagari',
    regions: ['Bihar (Mithila)', 'Jharkhand'],
    greeting: 'प्रणाम! किसान सहायक AI मे अहाँक स्वागत अछि। अपन खेती-किसानीक समस्या कहू।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'हमर फसल मे बीमारी लागि गेल अछि, की उपाय करी?',
      yellowLeaves: 'पात सब पियर किएक भ रहल अछि?',
      fertilizer: 'कोन खाद देब उचित रहत?',
      pestControl: 'कीड़ा-मकोड़ा सं फसल केँ कोना बचाबी?',
      sowing: 'बोआई सं पहिने की सावधानी राखल जाय?',
      weather: 'मौसम केर की हाल-चाल अछि?',
      schemes: 'हमरा लेल कोन सरकारी योजना सभ अछि?'
    }
  },
  {
    code: 'bho',
    name: 'Bhojpuri',
    nativeName: 'भोजपुरी',
    script: 'Devanagari',
    regions: ['Bihar', 'Eastern Uttar Pradesh', 'Jharkhand'],
    greeting: 'प्रणाम! किसान सहायक AI में रउआ सब के स्वागत बा। अपना खेती-किसानी के समस्या बताईं।',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'हमार फसल में रोग लाग गइल बा, का उपाय करीं?',
      yellowLeaves: 'पात सब पियर काहें होत बा?',
      fertilizer: 'एह मौसम में कवन खाद डालल सही रही?',
      pestControl: 'कीड़ा-मकोड़ा से फसल के कइसे बचाईं?',
      sowing: 'बोआई से पहिले कवन बात के ध्यान राखे के चाहीं?',
      weather: 'आगे के मौसम कइसन रही?',
      schemes: 'हमार खातिर कवन सरकारी योजना बा?'
    }
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English (India)',
    script: 'Latin',
    regions: ['Pan-India', 'Agri-Institutes', 'Universities'],
    greeting: 'Namaste! Welcome to Kisan Sahayak AI. Tell us about your farming problem in your preferred language.',
    transliterationSupported: true,
    speechSupported: true,
    ttsSupported: true,
    status: 'fully_supported',
    quickQuestions: {
      disease: 'My crop has a disease, what should I do?',
      yellowLeaves: 'Why are my leaves turning yellow?',
      fertilizer: 'Which fertilizer may be suitable?',
      pestControl: 'How can I manage pests safely?',
      sowing: 'What should I know before sowing?',
      weather: 'How can I find current weather information?',
      schemes: 'What government agricultural schemes might apply to me?'
    }
  }
];

export const POPULAR_LANGUAGE_CODES: string[] = ['hi', 'bho', 'te', 'bn', 'mr', 'ta', 'pa', 'gu', 'en'];

export function getLanguageByCode(code: string): LanguageConfig {
  const found = ALL_LANGUAGES.find((lang) => lang.code.toLowerCase() === code.toLowerCase());
  return found || ALL_LANGUAGES[0]; // fallback Hindi
}
