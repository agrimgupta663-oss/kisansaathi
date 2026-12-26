/* KisanSaathi Phase 2 — Expanded Multi-language i18n Store (9 Indian languages) */
window.KS = window.KS || {};

window.KS.LANGUAGES = [
  { code: 'hi', label: 'हिन्दी', speech: 'hi-IN', full: true },
  { code: 'en', label: 'English', speech: 'en-IN', full: true },
  { code: 'mr', label: 'मराठी', speech: 'mr-IN', full: false },
  { code: 'pa', label: 'ਪੰਜਾਬੀ', speech: 'pa-IN', full: false },
  { code: 'bn', label: 'বাংলা', speech: 'bn-IN', full: false },
  { code: 'ta', label: 'தமிழ்', speech: 'ta-IN', full: false },
  { code: 'te', label: 'తెలుగు', speech: 'te-IN', full: false },
  { code: 'gu', label: 'ગુજરાતી', speech: 'gu-IN', full: false },
  { code: 'kn', label: 'ಕನ್ನಡ', speech: 'kn-IN', full: false }
];

window.KS.I18N = {
  en: {
    brand: 'KisanSaathi',
    welcomeBadge: 'Pan-India • Voice-First • Free Guidance',
    welcomeTitle: 'Every Farmer’s Trusted Companion.',
    welcomeSub: 'Ask by voice in your language. Check crops, track farm plots & expenses, see 7-day weather, scan leaves, compare real Mandi profit, stay safe from loan traps, and know your land rights.',
    enterSite: 'Proceed to Site',
    speakStart: 'Speak to Start',
    listenGreeting: 'Listen Greeting',
    welcomeFoot1: 'Free Toll-Free Helpline: 1800-180-1551',
    welcomeFoot2: 'Zero bank password or Aadhaar stored',
    welcomeFoot3: 'Works on slow 2G/3G phones',
    greetingVoice: 'Namaste! Welcome to KisanSaathi. Choose your language and state, then tap Proceed to Site or tap Speak to Start and tell me what you need.',
    simpleMode: 'Simple', detailedMode: 'Detailed', autoSpeak: 'Auto-Speak',
    guideBtn: 'Guide', replayWelcome: 'Welcome', fastMode: 'Fast',
    installApp: 'Install App', offlineTag: 'Offline', onlineTag: 'Online',
    chooseNeed: 'What do you need help with today?',
    voiceHint: 'Try: "I need a loan", "My farm journal", or "7 day weather"',
    listen: 'Listen', stop: 'Stop', home: 'Home', back: 'Back', speak: 'Speak', audio: 'Replay',
    tiles: {
      crops: { title: 'My Crop Guide', desc: 'Plots journal, 7-day weather & organic tips' },
      scan: { title: 'Scan Plant Photo', desc: 'Leaf, weed, soil card & bottle check' },
      mandi: { title: 'Mandi Prices', desc: 'Real profit after diesel & transport' },
      loans: { title: 'Safe Loan Check', desc: 'Profit, -30% risk & KCC vs Sahukar' },
      schemes: { title: 'Govt Schemes', desc: 'PM-KISAN, PMFBY, KCC & docs list' },
      legal: { title: 'Land & Legal Help', desc: 'RoR, lease, mutation & banned sprays' }
    },
    quickUnits: 'Unit Converter', quickWeather: '7-Day Weather', quickJournal: 'My Farm Plots', quickAllied: 'Extra Income', quickSOS: 'Free Call 1800-180-1551',
    weatherSafe: 'Good Day to Work / Spray', weatherCaution: 'Check Rain Before Spraying', weatherDanger: 'Heavy Rain / Heat Alert — Wait', weatherOffline: 'Weather Offline — Check Sky',
    voiceTitle: 'Speak or Type Your Question', voiceListening: 'Listening… Speak now (e.g. "Mujhe loan lena hai")', voicePlaceholder: 'Type command if mic is unavailable…', voiceGo: 'Go',
    voiceNoSupport: 'Voice mic works best in Chrome/Edge. You can type a command below or tap any big icon!',
    voiceNotUnderstood: 'Sorry, I did not catch that. Try saying: Loan, Mandi, Crop, Journal, Weather, Photo, Schemes, Legal, or Home.',
    footerLeft: 'KisanSaathi Phase 2 • Educational guidance only — verify land & bank rules with official .gov.in portals.',
    footerRight: 'Kisan Helpline: 1800-180-1551 | PMFBY: 14447 | Cyber Fraud: 1930 | Free Legal Aid: 15100',
    fallbackNotice: 'Core UI translated. Deep agronomy & legal cards display in English/Hindi until native expert proofreading.'
  },
  hi: {
    brand: 'किसानसाथी',
    welcomeBadge: 'पूरा भारत • आवाज़ से चलें • बिल्कुल मुफ्त जानकारी',
    welcomeTitle: 'हर किसान का भरोसेमंद डिजिटल साथी।',
    welcomeSub: 'अपनी भाषा में बोलकर पूछें — फसल चुनें, खेत व खर्च डायरी रखें, 7-दिन मौसम देखें, पत्ते की फोटो जांचें, असली मंडी मुनाफा जानें और कर्ज़ के जाल से बचें।',
    enterSite: 'आगे बढ़ें', speakStart: 'बोलकर शुरू करें', listenGreeting: 'आवाज़ में सुनें',
    welcomeFoot1: 'मुफ्त किसान हेल्पलाइन: 1800-180-1551',
    welcomeFoot2: 'कोई बैंक पासवर्ड या आधार नहीं लिया जाता',
    welcomeFoot3: 'धीमे नेटवर्क और सस्ते फोन पर भी तेज़',
    greetingVoice: 'नमस्ते! किसानसाथी में आपका स्वागत है। अपनी भाषा और राज्य चुनें, फिर आगे बढ़ें दबाएं या बोलकर शुरू करें पर टैप करके बताएं कि आपको क्या चाहिए।',
    simpleMode: 'आसान', detailedMode: 'विस्तार', autoSpeak: 'ऑटो-सुनें',
    guideBtn: 'मदद', replayWelcome: 'स्वागत', fastMode: 'तेज़',
    installApp: 'ऐप इंस्टॉल', offlineTag: 'ऑफलाइन', onlineTag: 'ऑनलाइन',
    chooseNeed: 'आज आपको किस चीज़ में मदद चाहिए?',
    voiceHint: 'बोलकर देखें: "मुझे लोन लेना है", "खेत डायरी", या "7 दिन का मौसम"',
    listen: 'सुनें', stop: 'रोकें', home: 'होम', back: 'पीछे', speak: 'बोलें', audio: 'दोबारा सुनें',
    tiles: {
      crops: { title: 'मेरी फसल गाइड', desc: 'खेत डायरी, 7-दिन मौसम, कैलेंडर व जैविक उपाय' },
      scan: { title: 'पौधे की फोटो जांच', desc: 'पत्ता, खरपतवार, मिट्टी कार्ड व दवाई बोतल' },
      mandi: { title: 'मंडी भाव व मुनाफा', desc: 'डीजल और भाड़ा घटाकर असली कमाई' },
      loans: { title: 'सुरक्षित लोन जांच', desc: 'खर्च-मुनाफा, -30% जोखिम व KCC बनाम साहूकार' },
      schemes: { title: 'सरकारी योजनाएं', desc: 'PM-KISAN, बीमा, KCC और कागज़ात सूची' },
      legal: { title: 'ज़मीन व कानून मदद', desc: 'खतौनी/7-12, पट्टा, दाखिल-खारिज व बैन दवाई' }
    },
    quickUnits: 'बीघा-एकड़ कैलकुलेटर', quickWeather: '7-दिन मौसम', quickJournal: 'मेरे खेत व खर्च', quickAllied: 'अतिरिक्त कमाई', quickSOS: 'मुफ्त कॉल 1800-180-1551',
    weatherSafe: 'आज काम / छिड़काव के लिए सही दिन', weatherCaution: 'बारिश की संभावना — छिड़काव से पहले देखें', weatherDanger: 'तेज़ बारिश / गर्मी चेतावनी — रुकें', weatherOffline: 'मौसम ऑफलाइन — स्थानीय आसमान देखें',
    voiceTitle: 'अपना सवाल बोलें या लिखें', voiceListening: 'सुन रहे हैं… अब बोलिए (जैसे: "मुझे लोन लेना है")', voicePlaceholder: 'माइक न चले तो यहाँ लिखें…', voiceGo: 'जाएं',
    voiceNoSupport: 'बोलने वाला माइक Chrome या Edge में सबसे अच्छा चलता है। नीचे लिखकर जाएं या बड़ा बटन दबाएं!',
    voiceNotUnderstood: 'माफ करें, समझ नहीं आया। बोलिए: लोन, मंडी, फसल, खेत डायरी, मौसम, फोटो, योजना, कानून या होम।',
    footerLeft: 'किसानसाथी फेज़ 2 • यह जानकारी जागरूकता के लिए है — ज़मीन और बैंक नियम आधिकारिक .gov.in पोर्टल से जांचें।',
    footerRight: 'किसान कॉल: 1800-180-1551 | बीमा: 14447 | साइबर ठगी: 1930 | मुफ्त कानूनी मदद: 15100',
    fallbackNotice: ''
  },
  mr: {
    brand: 'किसानसाथी', welcomeBadge: 'संपूर्ण भारत • आवाजाने चालवा • मोफत माहिती',
    welcomeTitle: 'प्रत्येक शेतकऱ्याचा विश्वासार्ह साथी.',
    welcomeSub: 'तुमच्या भाषेत बोलून विचारा — पिके, ७ दिवसांचा हवामान अंदाज, पानाचा फोटो, बाजारभाव, सुरक्षित कर्ज व ७/१२ कायदेशीर मदत.',
    enterSite: 'पुढे जा', speakStart: 'बोलून सुरू करा', listenGreeting: 'आवाजात ऐका',
    simpleMode: 'सोपे', detailedMode: 'सविस्तर', autoSpeak: 'ऑटो-ऐका', guideBtn: 'मदत', replayWelcome: 'स्वागत', fastMode: 'वेगवान',
    installApp: 'अॅप इंस्टॉल', offlineTag: 'ऑफलाइन', onlineTag: 'ऑनलाइन',
    home: 'होम', back: 'मागे', speak: 'बोला', audio: 'पुन्हा ऐका', listen: 'ऐका', stop: 'थांबा',
    chooseNeed: 'आज तुम्हाला कशात मदत हवी आहे?', voiceHint: 'बोलून पहा: "मला कर्ज हवे आहे" किंवा "बाजारभाव"',
    quickUnits: 'गुंठा-एकर मोजणी', quickWeather: '७ दिवस हवामान', quickJournal: 'माझी शेती डायरी', quickAllied: 'अतिरिक्त उत्पन्न', quickSOS: 'मोफत कॉल 1800-180-1551',
    weatherSafe: 'फवारणीसाठी आज चांगला दिवस', weatherCaution: 'पावसाची शक्यता — तपासून फवारा', weatherDanger: 'मुसळधार पाऊस / उष्णता इशारा', weatherOffline: 'हवामान ऑफलाइन',
    voiceTitle: 'तुमचा प्रश्न बोला किंवा लिहा', voiceListening: 'ऐकत आहोत… बोला', voicePlaceholder: 'इथे टाइप करा…', voiceGo: 'जा',
    tiles: {
      crops: { title: 'पीक मार्गदर्शक', desc: 'शेती डायरी, हवामान व सेंद्रिय उपाय' },
      scan: { title: 'पानाचा फोटो तपासा', desc: 'रोग, तण, माती कार्ड व औषध बाटली' },
      mandi: { title: 'बाजारभाव व नफा', desc: 'वाहतूक खर्च वजा करून खरा नफा' },
      loans: { title: 'सुरक्षित कर्ज तपासणी', desc: 'खर्च, धोका व KCC विरुद्ध सावकार' },
      schemes: { title: 'सरकारी योजना', desc: 'PM-KISAN, पीक विमा व कागदपत्रे' },
      legal: { title: 'जमीन व कायदा मदत', desc: '7/12, फेरफार, भाडेपट्टा व बंदी औषधे' }
    },
    fallbackNotice: 'मुख्य मेनू मराठीत आहे; सखोल कायदा/पीक माहिती सध्या इंग्रजी/हिंदीत दाखवली जात आहे (तज्ज्ञ तपासणीनंतर पूर्ण होईल).'
  },
  pa: {
    brand: 'ਕਿਸਾਨਸਾਥੀ', welcomeBadge: 'ਸਾਰਾ ਭਾਰਤ • ਆਵਾਜ਼ ਨਾਲ ਚੱਲੋ • ਮੁਫ਼ਤ ਜਾਣਕਾਰੀ',
    welcomeTitle: 'ਹਰ ਕਿਸਾਨ ਦਾ ਭਰੋਸੇਮੰਦ ਸਾਥੀ।',
    welcomeSub: 'ਆਪਣੀ ਬੋਲੀ ਵਿੱਚ ਬੋਲ ਕੇ ਪੁੱਛੋ — ਫ਼ਸਲ, 7-ਦਿਨ ਮੌਸਮ, ਫੋਟੋ ਜਾਂਚ, ਮੰਡੀ ਭਾਅ, ਕਰਜ਼ਾ ਸੁਰੱਖਿਆ ਤੇ ਜ਼ਮੀਨੀ ਕਾਨੂੰਨ।',
    enterSite: 'ਅੱਗੇ ਵਧੋ', speakStart: 'ਬੋਲ ਕੇ ਸ਼ੁਰੂ ਕਰੋ', listenGreeting: 'ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ',
    simpleMode: 'ਆਸਾਨ', detailedMode: 'ਵਿਸਤਾਰ', autoSpeak: 'ਆਟੋ-ਸੁਣੋ', guideBtn: 'ਮਦਦ', replayWelcome: 'ਸਵਾਗਤ', fastMode: 'ਤੇਜ਼',
    installApp: 'ਐਪ ਇੰਸਟਾਲ', offlineTag: 'ਆਫਲਾਈਨ', onlineTag: 'ਆਨਲਾਈਨ',
    home: 'ਹੋਮ', back: 'ਪਿੱਛੇ', speak: 'ਬੋਲੋ', audio: 'ਮੁੜ ਸੁਣੋ', listen: 'ਸੁਣੋ', stop: 'ਰੋਕੋ',
    chooseNeed: 'ਅੱਜ ਤੁਹਾਨੂੰ ਕਿਸ ਚੀਜ਼ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?', voiceHint: 'ਬੋਲ ਕੇ ਦੇਖੋ: "ਕਰਜ਼ਾ ਚਾਹੀਦਾ" ਜਾਂ "ਕਣਕ ਦਾ ਮੰਡੀ ਭਾਅ"',
    quickUnits: 'ਕਨਾਲ-ਏਕੜ ਹਿਸਾਬ', quickWeather: '7-ਦਿਨ ਮੌਸਮ', quickJournal: 'ਮੇਰੇ ਖੇਤ ਤੇ ਖਰਚੇ', quickAllied: 'ਵਾਧੂ ਕਮਾਈ', quickSOS: 'ਮੁਫ਼ਤ ਕਾਲ 1800-180-1551',
    weatherSafe: 'ਸਪਰੇਅ ਲਈ ਅੱਜ ਵਧੀਆ ਦਿਨ', weatherCaution: 'ਮੀਂਹ ਦਾ ਅੰਦੇਸ਼ਾ — ਧਿਆਨ ਨਾਲ ਸਪਰੇਅ ਕਰੋ', weatherDanger: 'ਤੇਜ਼ ਮੀਂਹ / ਗਰਮੀ ਚੇਤਾਵਨੀ', weatherOffline: 'ਮੌਸਮ ਆਫਲਾਈਨ',
    voiceTitle: 'ਆਪਣਾ ਸਵਾਲ ਬੋਲੋ ਜਾਂ ਲਿਖੋ', voiceListening: 'ਸੁਣ ਰਹੇ ਹਾਂ… ਬੋਲੋ', voicePlaceholder: 'ਇੱਥੇ ਲਿਖੋ…', voiceGo: 'ਜਾਓ',
    tiles: {
      crops: { title: 'ਫ਼ਸਲ ਗਾਈਡ', desc: 'ਖੇਤ ਡਾਇਰੀ, ਮੌਸਮ ਅਤੇ ਜੈਵਿਕ ਤਰੀਕੇ' },
      scan: { title: 'ਪੱਤੇ ਦੀ ਫੋਟੋ ਜਾਂਚ', desc: 'ਬਿਮਾਰੀ, ਨਦੀਨ ਤੇ ਦਵਾਈ ਬੋਤਲ' },
      mandi: { title: 'ਮੰਡੀ ਭਾਅ ਤੇ ਮੁਨਾਫ਼ਾ', desc: 'ਡੀਜ਼ਲ ਘਟਾ ਕੇ ਅਸਲੀ ਕਮਾਈ' },
      loans: { title: 'ਸੁਰੱਖਿਅਤ ਕਰਜ਼ਾ ਜਾਂਚ', desc: 'KCC ਬਨਾਮ ਸ਼ਾਹੂਕਾਰ ਤੁਲਨਾ' },
      schemes: { title: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ', desc: 'PM-KISAN, ਬੀਮਾ ਅਤੇ ਕਾਗਜ਼ਾਤ' },
      legal: { title: 'ਜ਼ਮੀਨ ਤੇ ਕਾਨੂੰਨੀ ਮਦਦ', desc: 'ਜਮਾਂਬੰਦੀ, ਫ਼ਰਦ, ਪੱਟਾ ਤੇ ਪਾਬੰਦੀਸ਼ੁਦਾ ਸਪਰੇਅ' }
    },
    fallbackNotice: 'ਮੁੱਖ ਮੀਨੂ ਪੰਜਾਬੀ ਵਿੱਚ ਹੈ; ਵਿਸਤ੍ਰਿਤ ਕਾਨੂੰਨੀ ਗਾਈਡਾਂ ਫਿਲਹਾਲ ਹਿੰਦੀ/ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹਨ।'
  },
  bn: {
    brand: 'কিষাণসাথী', welcomeBadge: 'সারা ভারত • কণ্ঠস্বরে চালিত • বিনামূল্যে তথ্য',
    welcomeTitle: 'প্রতিটি কৃষকের বিশ্বস্ত সঙ্গী।',
    welcomeSub: 'নিজের ভাষায় বলে জিজ্ঞাসা করুন — ফসল, ৭ দিনের আবহাওয়া, পাতার ছবি, বাজার দর, ঋণ সুরক্ষা ও জমির আইন।',
    enterSite: 'এগিয়ে যান', speakStart: 'বলে শুরু করুন', listenGreeting: 'কণ্ঠে শুনুন',
    simpleMode: 'সহজ', detailedMode: 'বিস্তারিত', autoSpeak: 'অটো-শুনুন', guideBtn: 'সাহায্য', replayWelcome: 'স্বাগত', fastMode: 'দ্রুত',
    installApp: 'অ্যাপ ইনস্টল', offlineTag: 'অফলাইন', onlineTag: 'অনলাইন',
    home: 'হোম', back: 'পিছনে', speak: 'বলুন', audio: 'আবার শুনুন', listen: 'শুনুন', stop: 'থামুন',
    chooseNeed: 'আজ আপনার কী সাহায্য দরকার?', voiceHint: 'বলে দেখুন: "আমার ঋণ দরকার" বা "বাজার দর"',
    quickUnits: 'বিঘা-একর হিসাব', quickWeather: '৭-দিন আবহাওয়া', quickJournal: 'আমার জমি ও খরচ', quickAllied: 'বাড়তি আয়', quickSOS: 'বিনামূল্যে কল 1800-180-1551',
    weatherSafe: 'আজ স্প্রে করার ভালো দিন', weatherCaution: 'বৃষ্টির সম্ভাবনা — আগে দেখে নিন', weatherDanger: 'ভারী বৃষ্টি / গরম সতর্কতা', weatherOffline: 'আবহাওয়া অফলাইন',
    voiceTitle: 'আপনার প্রশ্ন বলুন বা লিখুন', voiceListening: 'শুনছি… বলুন', voicePlaceholder: 'এখানে লিখুন…', voiceGo: 'যান',
    tiles: {
      crops: { title: 'ফসল গাইড', desc: 'খামার ডায়েরি, আবহাওয়া ও জৈব পদ্ধতি' },
      scan: { title: 'গাছের ছবি পরীক্ষা', desc: 'রোগ, আগাছা ও ওষুধের বোতল' },
      mandi: { title: 'বাজার দর ও লাভ', desc: 'ভাড়া বাদ দিয়ে আসল লাভ' },
      loans: { title: 'নিরাপদ ঋণ পরীক্ষা', desc: 'KCC বনাম মহাজন সুদ তুলনা' },
      schemes: { title: 'সরকারি প্রকল্প', desc: 'PM-KISAN, বিমা ও নথিপত্র' },
      legal: { title: 'জমি ও আইনি সাহায্য', desc: 'খতিয়ান, লিজ ও নিষিদ্ধ কীটনাশক' }
    },
    fallbackNotice: 'মূল মেনু বাংলায় আছে; বিস্তারিত আইনি গাইড ইংরেজি/হিন্দিতে দেখানো হচ্ছে।'
  },
  ta: {
    brand: 'கிசான்சாதி', welcomeBadge: 'இந்தியா முழுவதும் • குரல் வழி • இலவச தகவல்',
    welcomeTitle: 'ஒவ்வொரு விவசாயியின் நம்பகமான துணை.',
    welcomeSub: 'உங்கள் மொழியில் பேசி கேளுங்கள் — பயிர், 7 நாள் வானிலை, இலை படம், சந்தை லாபம், கடன் பாதுகாப்பு & நிலச் சட்டம்.',
    enterSite: 'தொடரவும்', speakStart: 'பேசி தொடங்கவும்', listenGreeting: 'குரலில் கேள்',
    simpleMode: 'எளிய', detailedMode: 'விரிவான', autoSpeak: 'தானே கேள்', guideBtn: 'உதவி', replayWelcome: 'வரவேற்பு', fastMode: 'வேகம்',
    installApp: 'செயலி நிறுவு', offlineTag: 'ஆப்லைன்', onlineTag: 'ஆன்லைன்',
    home: 'முகப்பு', back: 'பின்', speak: 'பேசு', audio: 'கேள்', listen: 'கேள்', stop: 'நிறுத்து',
    chooseNeed: 'இன்று உங்களுக்கு என்ன உதவி வேண்டும்?', voiceHint: 'பேசி பாருங்கள்: "கடன் வேண்டும்" அல்லது "சந்தை விலை"',
    quickUnits: 'சென்ட்-ஏக்கர் கணக்கு', quickWeather: '7-நாள் வானிலை', quickJournal: 'என் நிலம் & செலவு', quickAllied: 'கூடுதல் வருமானம்', quickSOS: 'இலவச அழைப்பு 1800-180-1551',
    weatherSafe: 'மருந்து தெளிக்க நல்ல நாள்', weatherCaution: 'மழை வாய்ப்பு — சரிபார்க்கவும்', weatherDanger: 'கனமழை / வெப்ப எச்சரிக்கை', weatherOffline: 'வானிலை ஆப்லைன்',
    voiceTitle: 'உங்கள் கேள்வியை பேசுங்கள் / எழுதுங்கள்', voiceListening: 'கேட்கிறோம்… பேசுங்கள்', voicePlaceholder: 'இங்கே எழுதுங்கள்…', voiceGo: 'செல்',
    tiles: {
      crops: { title: 'பயிர் வழிகாட்டி', desc: 'நிலப் பதிவேடு, வானிலை & இயற்கை முறை' },
      scan: { title: 'இலை புகைப்படம்', desc: 'நோய், களை & மருந்து பாட்டில்' },
      mandi: { title: 'சந்தை விலை & லாபம்', desc: 'போக்குவரத்து கழித்த நிகர லாபம்' },
      loans: { title: 'பாதுகாப்பான கடன்', desc: 'KCC மற்றும் கடன் ஆபத்து கணிப்பு' },
      schemes: { title: 'அரசு திட்டங்கள்', desc: 'PM-KISAN, பயிர் காப்பீடு & ஆவணங்கள்' },
      legal: { title: 'நிலம் & சட்ட உதவி', desc: 'பட்டா, சிட்டா, குத்தகை & தடை மருந்துகள்' }
    },
    fallbackNotice: 'முக்கிய மெனு தமிழில் உள்ளது; விரிவான சட்ட வழிகாட்டிகள் ஆங்கிலம்/இந்தியில் காட்டப்படும்.'
  },
  te: {
    brand: 'కిసాన్‌సాథి', welcomeBadge: 'భారతదేశం అంతటా • వాయిస్ ఆధారితం • ఉచిత సమాచారం',
    welcomeTitle: 'ప్రతి రైతుకు నమ్మకమైన సహాయకుడు.',
    welcomeSub: 'మీ భాషలో మాట్లాడి అడగండి — పంటలు, 7 రోజుల వాతావరణం, ఆకు ఫోటో, మార్కెట్ లాభం, రుణ భద్రత & భూమి చట్టం.',
    enterSite: 'ముందుకు వెళ్ళండి', speakStart: 'మాట్లాడి ప్రారంభించండి', listenGreeting: 'వినండి',
    simpleMode: 'సులభం', detailedMode: 'వివరం', autoSpeak: 'ఆటో-వినండి', guideBtn: 'సహాయం', replayWelcome: 'స్వాగతం', fastMode: 'వేగం',
    installApp: 'యాప్ ఇన్‌స్టాల్', offlineTag: 'ఆఫ్‌లైన్', onlineTag: 'ఆన్‌లైన్',
    home: 'హోమ్', back: 'వెనుకకు', speak: 'మాట్లాడండి', audio: 'మళ్ళీ వినండి', listen: 'వినండి', stop: 'ఆపండి',
    chooseNeed: 'ఈ రోజు మీకు ఏ సహాయం కావాలి?', voiceHint: 'చెప్పండి: "నాకు రుణం కావాలి" లేదా "మార్కెట్ ధర"',
    quickUnits: 'ఎకరం-గుంట లెక్క', quickWeather: '7-రోజుల వాతావరణం', quickJournal: 'నా పొలం & ఖర్చులు', quickAllied: 'అదనపు ఆదాయం', quickSOS: 'ఉచిత కాల్ 1800-180-1551',
    weatherSafe: 'పిచికారీకి ఈ రోజు మంచిది', weatherCaution: 'వర్షం సూచన — జాగ్రత్తగా చూడండి', weatherDanger: 'భారీ వర్షం / వేడి హెచ్చరిక', weatherOffline: 'వాతావరణం ఆఫ్‌లైన్',
    voiceTitle: 'మీ ప్రశ్నను మాట్లాడండి లేదా టైప్ చేయండి', voiceListening: 'వింటున్నాము… మాట్లాడండి', voicePlaceholder: 'ఇక్కడ టైప్ చేయండి…', voiceGo: 'వెళ్ళండి',
    tiles: {
      crops: { title: 'పంట గైడ్', desc: 'పొలం డైరీ, వాతావరణం & సేంద్రీయ పద్ధతులు' },
      scan: { title: 'ఆకు ఫోటో పరీక్ష', desc: 'తెగుళ్లు, కలుపు & మందు సీసా' },
      mandi: { title: 'మార్కెట్ ధర & లాభం', desc: 'రవాణా ఖర్చు పోగా నికర లాభం' },
      loans: { title: 'సురక్షిత రుణ తనిఖీ', desc: 'KCC vs వడ్డీ వ్యాపారులు' },
      schemes: { title: 'ప్రభుత్వ పథకాలు', desc: 'PM-KISAN, పంట బీమా & పత్రాలు' },
      legal: { title: 'భూమి & చట్ట సహాయం', desc: '1-B/అడంగల్, కౌలు & నిషేధిత మందులు' }
    },
    fallbackNotice: 'ప్రధాన మెనూ తెలుగులో ఉంది; లోతైన చట్టపరమైన సమాచారం ఇంగ్లీష్/హిందీలో చూపబడుతోంది.'
  },
  gu: {
    brand: 'કિસાનસાથી', welcomeBadge: 'સમગ્ર ભારત • અવાજથી ચાલે • મફત માહિતી',
    welcomeTitle: 'દરેક ખેડૂતનો વિશ્વસનીય સાથી.',
    welcomeSub: 'તમારી ભાષામાં બોલીને પૂછો — પાક, ૭ દિવસનું હવામાન, પાનનો ફોટો, બજાર ભાવ, સુરક્ષિત લોન અને જમીન કાયદો.',
    enterSite: 'આગળ વધો', speakStart: 'બોલીને શરૂ કરો', listenGreeting: 'અવાજમાં સાંભળો',
    simpleMode: 'સરળ', detailedMode: 'વિગત', autoSpeak: 'ઓટો-સાંભળો', guideBtn: 'મદદ', replayWelcome: 'સ્વાગત', fastMode: 'ઝડપી',
    installApp: 'એપ ઇન્સ્ટોલ', offlineTag: 'ઓફલાઇન', onlineTag: 'ઓનલાઇન',
    home: 'હોમ', back: 'પાછળ', speak: 'બોલો', audio: 'ફરી સાંભળો', listen: 'સાંભળો', stop: 'રોકો',
    chooseNeed: 'આજે તમને શેમાં મદદ જોઈએ છે?', voiceHint: 'બોલો: "મને લોન જોઈએ છે" અથવા "બજાર ભાવ"',
    quickUnits: 'વીઘા-એકર ગણતરી', quickWeather: '૭-દિવસ હવામાન', quickJournal: 'મારા ખેતર અને ખર્ચ', quickAllied: 'વધારાની આવક', quickSOS: 'મફત કોલ 1800-180-1551',
    weatherSafe: 'છંટકાવ માટે આજે સારો દિવસ', weatherCaution: 'વરસાદની શક્યતા — તપાસીને છાંટો', weatherDanger: 'ભારે વરસાદ / ગરમી ચેતવણી', weatherOffline: 'હવામાન ઓફલાઇન',
    voiceTitle: 'તમારો પ્રશ્ન બોલો અથવા લખો', voiceListening: 'સાંભળી રહ્યા છીએ… બોલો', voicePlaceholder: 'અહીં લખો…', voiceGo: 'જાઓ',
    tiles: {
      crops: { title: 'પાક માર્ગદર્શન', desc: 'ખેતર ડાયરી, હવામાન અને સજીવ ઉપાયો' },
      scan: { title: 'પાનનો ફોટો તપાસો', desc: 'રોગ, નીંદણ અને દવાની બોટલ' },
      mandi: { title: 'બજાર ભાવ અને નફો', desc: 'ભાડું બાદ કરી અસલી કમાણી' },
      loans: { title: 'સુરક્ષિત લોન તપાસ', desc: 'KCC વિ. શાહુકાર વ્યાજ તુલના' },
      schemes: { title: 'સરકારી યોજનાઓ', desc: 'PM-KISAN, પાક વીમો અને દસ્તાવેજ' },
      legal: { title: 'જમીન અને કાનૂની મદદ', desc: '7/12, 8A, ગણોત અને પ્રતિબંધિત દવા' }
    },
    fallbackNotice: 'મુખ્ય મેનૂ ગુજરાતીમાં છે; વિગતવાર કાયદાકીય માર્ગદર્શન અંગ્રેજી/હિન્દીમાં છે.'
  },
  kn: {
    brand: 'ಕಿಸಾನ್‌ಸಾಥಿ', welcomeBadge: 'ಭಾರತದಾದ್ಯಂತ • ಧ್ವನಿ ಆಧಾರಿತ • ಉಚಿತ ಮಾಹಿತಿ',
    welcomeTitle: 'ಪ್ರತಿ ರೈತನ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಗಾತಿ.',
    welcomeSub: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ ಕೇಳಿ — ಬೆಳೆಗಳು, 7 ದಿನದ ಹವಾಮಾನ, ಎಲೆ ಫೋಟೋ, ಮಾರುಕಟ್ಟೆ ಲಾಭ, ಸಾಲ ಸುರಕ್ಷತೆ & ಭೂ ಕಾನೂನು.',
    enterSite: 'ಮುಂದೆ ಸಾಗಿ', speakStart: 'ಮಾತನಾಡಿ ಆರಂಭಿಸಿ', listenGreeting: 'ಕೇಳಿ',
    simpleMode: 'ಸರಳ', detailedMode: 'ವಿವರ', autoSpeak: 'ಆಟೋ-ಕೇಳಿ', guideBtn: 'ಸಹಾಯ', replayWelcome: 'ಸ್ವಾಗತ', fastMode: 'ವೇಗ',
    installApp: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್', offlineTag: 'ಆಫ್‌ಲೈನ್', onlineTag: 'ಆನ್‌ಲೈನ್',
    home: 'ಹೋಮ್', back: 'ಹಿಂದೆ', speak: 'ಮಾತನಾಡಿ', audio: 'ಮತ್ತೆ ಕೇಳಿ', listen: 'ಕೇಳಿ', stop: 'ನಿಲ್ಲಿಸಿ',
    chooseNeed: 'ಇಂದು ನಿಮಗೆ ಯಾವ ಸಹಾಯ ಬೇಕು?', voiceHint: 'ಹೇಳಿ: "ನನಗೆ ಸಾಲ ಬೇಕು" ಅಥವಾ "ಮಾರುಕಟ್ಟೆ ದರ"',
    quickUnits: 'ಗುಂಟೆ-ಎಕರೆ ಲೆಕ್ಕ', quickWeather: '7-ದಿನ ಹವಾಮಾನ', quickJournal: 'ನನ್ನ ಜಮೀನು & ವೆಚ್ಚ', quickAllied: 'ಹೆಚ್ಚುವರಿ ಆದಾಯ', quickSOS: 'ಉಚಿತ ಕರೆ 1800-180-1551',
    weatherSafe: 'ಸಿಂಪಡಿಸಲು ಇಂದು ಉತ್ತಮ ದಿನ', weatherCaution: 'ಮಳೆ ಸಾಧ್ಯತೆ — ಪರಿಶೀಲಿಸಿ', weatherDanger: 'ಭಾರೀ ಮಳೆ / ಬಿಸಿಲು ಎಚ್ಚರಿಕೆ', weatherOffline: 'ಹವಾಮಾನ ಆಫ್‌ಲೈನ್',
    voiceTitle: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಬರೆಯಿರಿ', voiceListening: 'ಕೇಳುತ್ತಿದ್ದೇವೆ… ಮಾತನಾಡಿ', voicePlaceholder: 'ಇಲ್ಲಿ ಬರೆಯಿರಿ…', voiceGo: 'ಹೋಗಿ',
    tiles: {
      crops: { title: 'ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ', desc: 'ಜಮೀನು ಡೈರಿ, ಹವಾಮಾನ & ಸಾವಯವ ವಿಧಾನ' },
      scan: { title: 'ಎಲೆ ಫೋಟೋ ಪರೀಕ್ಷೆ', desc: 'ರೋಗ, ಕಳೆ & ಔಷಧ ಬಾಟಲಿ' },
      mandi: { title: 'ಮಾರುಕಟ್ಟೆ ದರ & ಲಾಭ', desc: 'ಸಾರಿಗೆ ವೆಚ್ಚ ಕಳೆದ ನಿವ್ವಳ ಲಾಭ' },
      loans: { title: 'ಸುರಕ್ಷಿತ ಸಾಲ ಪರಿಶೀಲನೆ', desc: 'KCC vs ಖಾಸಗಿ ಬಡ್ಡಿ ಹೋಲಿಕೆ' },
      schemes: { title: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', desc: 'PM-KISAN, ಬೆಳೆ ವಿಮೆ & ದಾಖಲೆಗಳು' },
      legal: { title: 'ಭೂಮಿ & ಕಾನೂನು ಸಹಾಯ', desc: 'RTC/ಪಹಣಿ, ಗುತ್ತಿಗೆ & ನಿಷೇಧಿತ ಔಷಧಿ' }
    },
    fallbackNotice: 'ಮುಖ್ಯ ಮೆನು ಕನ್ನಡದಲ್ಲಿದೆ; ಆಳವಾದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ ಇಂಗ್ಲಿಷ್/ಹಿಂದಿಯಲ್ಲಿದೆ.'
  }
};

window.KS.t = function (lang, key) {
  const dict = window.KS.I18N[lang] || window.KS.I18N.en;
  const parts = key.split('.');
  let val = dict;
  for (const p of parts) val = val && val[p];
  if (val !== undefined) return val;
  let fb = window.KS.I18N.en;
  for (const p of parts) fb = fb && fb[p];
  return fb !== undefined ? fb : key;
};

window.KS.getSpeechLocale = function (lang) {
  const found = window.KS.LANGUAGES.find((l) => l.code === lang);
  return found ? found.speech : 'en-IN';
};
