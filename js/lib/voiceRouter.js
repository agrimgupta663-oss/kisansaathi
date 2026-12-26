/* KisanSaathi Phase 2 — Multilingual Pan-India Voice Intent Router (9 languages!) */
window.KS = window.KS || {};

(function () {
  const CROP_KEYWORDS = [
    { id: 'wheat', words: ['wheat', 'gehu', 'gehun', 'gehoon', 'गेहूं', 'गेहूँ', 'गहू', 'ਕਣਕ', 'গম', 'கோதுமை', 'గోధుమ', 'ઘઉં', 'ಗೋಧಿ'] },
    { id: 'paddy', words: ['paddy', 'rice', 'dhan', 'chawal', 'धान', 'चावल', 'भात', 'ਝੋਨਾ', 'ধান', 'நெல்', 'వరి', 'ડાંગર', 'ಭತ್ತ'] },
    { id: 'mustard', words: ['mustard', 'sarson', 'sarso', 'rai', 'सरसों', 'राय', 'मोहरी', 'ਸਰ੍ਹੋਂ', 'সরিষা'] },
    { id: 'chana', words: ['chana', 'gram', 'chickpea', 'चना', 'हरभरा', 'ਛੋਲੇ'] },
    { id: 'soybean', words: ['soybean', 'soya', 'soyabean', 'सोयाबीन'] },
    { id: 'cotton', words: ['cotton', 'kapas', 'कपास', 'कापूस', 'ਕਪਾਹ', 'பருத்தி', 'పత్తి', 'કપાસ', 'ಹತ್ತಿ'] },
    { id: 'maize', words: ['maize', 'corn', 'makka', 'मक्का', 'मका', 'ਮੱਕੀ'] },
    { id: 'groundnut', words: ['groundnut', 'peanut', 'moongfali', 'mungfali', 'मूंगफली', 'ಶೇಂಗಾ'] },
    { id: 'tur', words: ['tur', 'arhar', 'pigeon pea', 'dal', 'अरहर', 'तूर'] },
    { id: 'onion', words: ['onion', 'pyaj', 'pyaz', 'kanda', 'प्याज', 'प्याज़', 'कांदा', 'ਪਿਆਜ਼', 'পেঁয়াজ', 'வெங்காயம்', 'ఉల్లి'] },
    { id: 'tomato', words: ['tomato', 'tamatar', 'टमाटर', 'टोमॅटो'] },
    { id: 'sugarcane', words: ['sugarcane', 'ganna', 'cane', 'गन्ना', 'ऊस', 'ਗੰਨਾ', 'கரும்பு', 'చెరకు'] }
  ];

  function hasAny(text, words) {
    return words.some((w) => text.includes(w));
  }
  function detectCrop(text) {
    for (const c of CROP_KEYWORDS) {
      if (hasAny(text, c.words)) return c.id;
    }
    return null;
  }

  window.KS.parseVoiceIntent = function (rawText) {
    const text = String(rawText || '').trim().toLowerCase();
    if (!text) return { action: 'unknown', replyEn: 'Please say something.', replyHi: 'कृपया कुछ बोलिए।' };

    if (hasAny(text, ['stop', 'ruko', 'chup', 'band karo', 'quiet', 'रुको', 'चुप', 'बंद', 'थांबा', 'ਰੋਕੋ', 'থামুন', 'நிறுத்து', 'ఆపండి', 'રોકો', 'ನಿಲ್ಲಿಸಿ'])) {
      return { action: 'stop', replyEn: 'Stopped.', replyHi: 'आवाज़ रोक दी गई।' };
    }
    if (hasAny(text, ['repeat', 'replay', 'phir se', 'dobara', 'fir se', 'दोबारा', 'फिर से'])) {
      return { action: 'replay', replyEn: 'Replaying.', replyHi: 'दोबारा सुना रहे हैं।' };
    }
    if (hasAny(text, ['back', 'wapas', 'piche', 'peeche', 'पीछे', 'वापस', 'मागे', 'ਪਿੱਛੇ', 'পিছনে', 'பின்', 'వెనుకకు', 'પાછળ', 'ಹಿಂದೆ'])) {
      return { action: 'back', replyEn: 'Going back.', replyHi: 'पीछे जा रहे हैं।' };
    }
    if (hasAny(text, ['home', 'main menu', 'ghar', 'shuru', 'होम', 'शुरू', 'मुखपृष्ठ', 'முகப்பு', 'హోమ్', 'હોમ', 'ಹೋಮ್'])) {
      return { action: 'home', view: 'home', replyEn: 'Opening home screen.', replyHi: 'होम स्क्रीन खुल रही है।' };
    }
    if (hasAny(text, ['detailed mode', 'bento', 'vistaar', 'विस्तार'])) {
      return { action: 'mode', mode: 'detailed', replyEn: 'Switched to Detailed Mode.', replyHi: 'विस्तार मोड चालू हो गया।' };
    }
    if (hasAny(text, ['simple mode', 'aasaan', 'asaan', 'आसान'])) {
      return { action: 'mode', mode: 'simple', replyEn: 'Switched to Simple Mode.', replyHi: 'आसान मोड चालू हो गया।' };
    }

    const cropId = detectCrop(text);

    // Phase 3: Community Voice Board
    if (hasAny(text, ['community', 'samuday', 'charcha', 'forum', 'other farmers', 'voice note', 'समुदाय', 'चर्चा', 'किसान चौपाल'])) {
      return { action: 'navigate', view: 'schemes', subtab: 'community', replyEn: 'Opening Farmer Community voice notes and tips.', replyHi: 'किसान समुदाय और आवाज़ चर्चा खोल रहे हैं।' };
    }

    // Phase 3: Nearby KVK / Cold Storage / Soil Lab / CSC / Bank Finder
    if (hasAny(text, ['nearby', 'near me', 'kvk', 'krishi vigyan', 'cold storage', 'godown', 'warehouse', 'soil lab', 'csc', 'custom hiring', 'नजदीकी', 'पास में', 'कोल्ड स्टोरेज', 'गोदाम', 'केंद्र'])) {
      return { action: 'navigate', view: 'schemes', subtab: 'hubs', replyEn: 'Opening Nearby KVK, Cold Storage, Bank and CSC locator.', replyHi: 'नज़दीकी केवीके, कोल्ड स्टोरेज, बैंक और सीएससी खोज खोल रहे हैं।' };
    }

    // Phase 3/4: Solar Pump / Organic PGS shortcut
    if (hasAny(text, ['solar pump', 'kusum', 'pgs', 'organic cert', 'सोलर पंप', 'कुसुम', 'जैविक प्रमाण'])) {
      return { action: 'navigate', view: 'crops', subtab: 'sustainable', replyEn: 'Opening Solar Pump savings and PGS-India organic tracker.', replyHi: 'सोलर पंप बचत और जैविक प्रमाणन गाइड खोल रहे हैं।' };
    }

    if (hasAny(text, ['journal', 'diary', 'my plot', 'plot', 'expense', 'kharcha', 'hisab', 'reminder', 'डायरी', 'खर्च', 'खर्चा', 'हिसाब', 'खेत डायरी', 'मेरे खेत', 'मेरा खर्च', 'શેતી ડાયરી', 'ಖರ್ಚು', 'డైరీ'])) {
      return { action: 'navigate', view: 'crops', subtab: 'journal', replyEn: 'Opening your Multi-Plot Farm Journal and Reminders.', replyHi: 'आपकी खेत और खर्च डायरी खोल रहे हैं।' };
    }

    if (hasAny(text, ['weather', 'forecast', '7 day', 'seven day', 'mausam', 'rain', 'baarish', 'barish', 'temperature', 'मौसम', 'बारिश', 'हवामान', 'ਮੌਸਮ', 'আবহাওয়া', 'வானிலை', 'వాతావరణం', 'હવામાન', 'ಹವಾಮಾನ'])) {
      return { action: 'navigate', view: 'crops', subtab: 'weather', replyEn: 'Opening the 7-day weather and spray-window forecast.', replyHi: '7 दिन का मौसम और छिड़काव सलाह खोल रहे हैं।' };
    }

    if (hasAny(text, ['bigha', 'acre', 'hectare', 'katha', 'kanal', 'guntha', 'cent', 'unit', 'converter', 'बीघा', 'एकड़', 'हेक्टेयर', 'कट्टा', 'कनाल', 'गुंठा', 'नाप', 'गुंठा-एकर', 'ਕਨਾਲ'])) {
      return { action: 'navigate', view: 'crops', subtab: 'units', replyEn: 'Opening the local land and weight unit converter.', replyHi: 'बीघा और एकड़ कैलकुलेटर खोल रहे हैं।' };
    }

    if (hasAny(text, ['dairy', 'cow', 'buffalo', 'bee', 'honey', 'mushroom', 'vermicompost', 'poultry', 'fish', 'extra income', 'allied', 'दूध', 'मधुमक्खी', 'मशरूम', 'कमाई'])) {
      return { action: 'navigate', view: 'crops', subtab: 'allied', replyEn: 'Opening extra allied income ideas.', replyHi: 'अतिरिक्त कमाई के तरीके दिखा रहे हैं।' };
    }

    if (hasAny(text, ['loan', 'karz', 'karza', 'debt', 'emi', 'kcc', 'bank', 'sahukar', 'moneylender', 'byaj', 'interest', 'udhar', 'udhaar', 'break even', 'profit calculator', 'kadan', 'runam', 'rin', 'sala', 'लोन', 'कर्ज', 'कर्ज़', 'बैंक', 'ब्याज', 'साहूकार', 'उधार', 'ਕਰਜ਼ਾ', 'ঋণ', 'கடன்', 'రుణం', 'લોન', 'ಸಾಲ'])) {
      const subtab = hasAny(text, ['bank', 'kcc', 'sahukar', 'बैंक', 'साहूकार', 'byaj', 'ब्याज']) ? 'banking' : 'calc';
      return { action: 'navigate', view: 'loans', subtab, cropId, replyEn: 'Opening Safe Loan and Banking help.', replyHi: 'सुरक्षित लोन और बैंक जानकारी खोल रहे हैं।' };
    }

    if (hasAny(text, ['banned pesticide', 'ban pesticide', 'pesticide ban', 'banned spray', 'pesticide list', 'banned list', 'ban dawai', 'बैन दवाई', 'प्रतिबंधित कीटनाशक'])) {
      return { action: 'navigate', view: 'legal', subtab: 'pesticides', replyEn: 'Opening the CIB&RC banned and restricted pesticide safety list.', replyHi: 'प्रतिबंधित और सुरक्षित दवाइयों की सूची खोल रहे हैं।' };
    }

    if (hasAny(text, ['scan', 'photo', 'camera', 'leaf', 'yellow', 'rust', 'disease', 'keeda', 'kida', 'weed', 'kharpatwar', 'degrad', 'bottle', 'mrp', 'soil card', 'form', 'फोटो', 'पत्ता', 'पत्ते', 'पीला', 'रोग', 'कीड़ा', 'खरपतवार', 'बोतल', 'मिट्टी कार्ड', 'फॉर्म', 'ਫੋਟੋ', 'ছবি', 'படம்', 'ఫోటో', 'ફોટો', 'ಫೋಟೋ']) || /\bpest(s)?\b/.test(text)) {
      let subtab = 'plant';
      if (hasAny(text, ['soil', 'mitti', 'मिट्टी'])) subtab = 'soil';
      else if (hasAny(text, ['bottle', 'mrp', 'dawai', 'दवाई', 'बोतल'])) subtab = 'bottle';
      else if (hasAny(text, ['form', 'paper', 'पर्चा', 'फॉर्म'])) subtab = 'form';
      return { action: 'navigate', view: 'scan', subtab, replyEn: 'Opening Photo Doctor. Upload a photo or use the symptom chips.', replyHi: 'फोटो जांच खुल गई है। साफ फोटो अपलोड करें या लक्षण चुनें।' };
    }

    if (hasAny(text, ['mandi', 'rate', 'price', 'bhav', 'sell', 'bech', 'enam', 'msp', 'diesel', 'transport', 'storage', 'godown', 'मंडी', 'भाव', 'रेट', 'दाम', 'बेचना', 'बेच', 'बाजारभाव', 'ਮੰਡੀ', 'বাজার', 'சந்தை', 'ధర', 'બજાર', 'ಮಾರುಕಟ್ಟೆ'])) {
      return {
        action: 'navigate', view: 'mandi', cropId: cropId || 'wheat',
        replyEn: cropId ? `Opening Mandi net profit for ${cropId}.` : 'Opening Mandi prices and net profit comparison.',
        replyHi: cropId ? `${cropId} का मंडी भाव और असली मुनाफा खोल रहे हैं।` : 'मंडी भाव और मुनाफा तुलना खोल रहे हैं।'
      };
    }

    if (hasAny(text, ['scheme', 'yojana', 'pm kisan', 'pmkisan', 'pmfby', 'bima', 'insurance', 'subsidy', 'kusum', 'solar', 'drip', 'agristack', 'helpline', 'call', 'योजना', 'बीमा', 'सब्सिडी', 'सोलर', 'हेल्पलाइन', 'कॉल', 'ਸਕੀਮ', 'প্রকল্প', 'திட்டம்', 'పథకం', 'યોજના', 'ಯೋಜನೆ'])) {
      const subtab = hasAny(text, ['helpline', 'call', '1800', '14447', '1930', 'हेल्पलाइन']) ? 'helplines' : 'schemes';
      return { action: 'navigate', view: 'schemes', subtab, replyEn: 'Opening government schemes and insurance help.', replyHi: 'सरकारी योजनाएं और फसल बीमा खोल रहे हैं।' };
    }

    if (hasAny(text, ['legal', 'law', 'kanoon', 'zameen', 'jamin', 'land', 'khatauni', 'khasra', 'jamabandi', '7/12', '7 12', 'satbara', 'rtc', 'pahani', 'patta', 'chitta', 'bhulekh', 'mutation', 'dakhil', 'ferfar', 'lease', 'bataidar', 'tenancy', 'boundary', 'fpo', 'pgs', 'banned', 'ban', 'cyber', 'fraud', 'ombudsman', 'stubble', 'parali', 'कानून', 'ज़मीन', 'जमीन', 'खतौनी', 'खसरा', 'जमाबंदी', 'पट्टा', 'फेरफार', 'दाखिल', 'बैन', 'ठगी', 'पराली', 'धोखा', 'ਜਮਾਂਬੰਦੀ', 'খতিয়ান', 'பட்டா', 'భూమి', 'કાયદો', 'ಕಾನೂನು'])) {
      let subtab = 'records';
      if (hasAny(text, ['ban', 'banned', 'pesticide', 'insecticide', 'बैन', 'दवाई'])) subtab = 'pesticides';
      else if (hasAny(text, ['law', 'lease', 'bataidar', 'mutation', 'seed', 'contract', 'fraud', 'cyber', 'ombudsman', 'parali', 'fpo', 'pgs', 'पट्टा', 'कानून', 'दाखिल', 'बीज', 'ठगी', 'पराली'])) subtab = 'laws';
      return { action: 'navigate', view: 'legal', subtab, replyEn: 'Opening Land Records and Farming Legal Help.', replyHi: 'ज़मीन के कागज़ और कानूनी मदद खोल रहे हैं।' };
    }

    if (cropId || hasAny(text, ['crop', 'fasal', 'grow', 'kheti', 'sow', 'seed', 'organic', 'intercrop', 'calendar', 'fertilizer', 'khad', 'urea', 'neem', 'rotation', 'spray', 'फसल', 'खेती', 'बुवाई', 'बीज', 'जैविक', 'खाद', 'यूरिया', 'कैलेंडर', 'पीक', 'ਫ਼ਸਲ', 'ফসল', 'பயிர்', 'పంట', 'પાક', 'ಬೆಳೆ'])) {
      let subtab = 'advisor';
      if (hasAny(text, ['organic', 'neem', 'intercrop', 'rotation', 'जैविक', 'नीम'])) subtab = 'sustainable';
      else if (hasAny(text, ['seed', 'germination', 'बीज'])) subtab = 'seed';
      return {
        action: 'navigate', view: 'crops', subtab, cropId: cropId || undefined,
        replyEn: cropId ? `Opening growing guide for ${cropId}.` : 'Opening Crop and Sustainable Growing Advisor.',
        replyHi: cropId ? `${cropId} की खेती गाइड खोल रहे हैं।` : 'फसल और खेती गाइड खोल रहे हैं।'
      };
    }

    return {
      action: 'unknown', query: text,
      replyEn: window.KS.t('en', 'voiceNotUnderstood'),
      replyHi: window.KS.t('hi', 'voiceNotUnderstood')
    };
  };
})();
