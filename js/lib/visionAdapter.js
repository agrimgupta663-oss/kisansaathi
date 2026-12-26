/* KisanSaathi Phase 2 — Image Compressor, Quality Check, Guided Symptom Wizard & Secure Proxy Hook
 * NEVER put Gemini/OpenAI API keys in frontend JS!
 * To enable live AI analysis, deploy backend/vision-proxy.example.js and set:
 *   window.KS_VISION_PROXY_URL = 'https://your-worker.yourname.workers.dev/analyze';
 */
window.KS = window.KS || {};

window.KS.SYMPTOM_PARTS = [
  { id: 'leaf', label: 'Leaf / पत्ता', icon: '🍃' },
  { id: 'stem', label: 'Stem / तना', icon: '🌿' },
  { id: 'root', label: 'Root / जड़', icon: '🌱' },
  { id: 'fruit', label: 'Fruit / फल-दाना', icon: '🍅' }
];

window.KS.SYMPTOM_SIGNS = [
  { id: 'yellow', label: 'Yellowing / पीला पड़ना', icon: '🟡' },
  { id: 'holes', label: 'Holes / छेद या कटा हुआ', icon: '🐛' },
  { id: 'powder', label: 'Powder / सफेद या नारंगी धब्बे', icon: '⚪' },
  { id: 'curling', label: 'Curling / मुड़ना', icon: '🌀' },
  { id: 'wilting', label: 'Wilting / मुरझाना', icon: '🥀' }
];

window.KS.Vision = {
  async compressAndInspect(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image'));
        img.onload = () => {
          const maxDim = 900;
          const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);

          const sw = 80;
          const sh = Math.max(1, Math.round((80 * h) / w));
          const small = document.createElement('canvas');
          small.width = sw; small.height = sh;
          const sctx = small.getContext('2d');
          sctx.drawImage(canvas, 0, 0, sw, sh);
          const pixels = sctx.getImageData(0, 0, sw, sh).data;

          let lumSum = 0, edgeSum = 0, yellowCount = 0;
          const lumArr = [];
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            lumSum += lum; lumArr.push(lum);
            if (r > 140 && g > 120 && b < 95) yellowCount++;
          }
          for (let y = 0; y < sh; y++) {
            for (let x = 0; x < sw - 1; x++) {
              edgeSum += Math.abs(lumArr[y * sw + x] - lumArr[y * sw + x + 1]);
            }
          }
          const avgLum = Math.round(lumSum / lumArr.length);
          const avgEdge = +(edgeSum / lumArr.length).toFixed(1);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
          const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
          const isTooDark = avgLum < 52;
          const isBlurry = avgEdge < 6.0;
          resolve({
            dataUrl, width: w, height: h, kb, avgLum, avgEdge,
            yellowRatio: +(yellowCount / lumArr.length).toFixed(2),
            qualityStatus: isTooDark || isBlurry ? 'poor' : 'good',
            qualityWarning: isTooDark
              ? 'Photo is too dark — move into daylight and retake.'
              : isBlurry
              ? 'Photo looks blurry — hold phone steady 15–20 cm from the leaf/label.'
              : null
          });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  },

  async analyze({ mode, question, inspection, part, sign }) {
    // 1. Live secure backend proxy hook (if configured by site owner)
    if (window.KS_VISION_PROXY_URL && inspection?.dataUrl) {
      try {
        const res = await fetch(window.KS_VISION_PROXY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode, question, part, sign, imageDataUrl: inspection.dataUrl })
        });
        if (res.ok) {
          const live = await res.json();
          return { demo: false, ...live };
        }
      } catch (_) {
        // Fall through cleanly to offline/demo safety guidance
      }
    }

    // 2. Reject dark/blurry photos instead of guessing
    if (inspection && inspection.qualityStatus === 'poor') {
      return {
        demo: true, confidence: 35, status: 'danger',
        title: 'Photo Too Unclear — Do NOT Spray Yet!',
        summary: inspection.qualityWarning || 'Low clarity photo detected.',
        steps: [
          'Retake photo in bright morning sunlight (avoid shadow over leaf).',
          'Show ONE affected leaf or bottle label up close, plus one wider plant view.',
          'Still unsure? Call Kisan Call Centre 1800-180-1551 for FREE expert help.'
        ],
        organic: 'Wait until confirmed before spending money on any spray.',
        caution: 'Low confidence (<80%): escalate to nearest KVK or 1800-180-1551.'
      };
    }

    const q = String(question || '').toLowerCase();

    if (mode === 'soil') {
      return {
        demo: true, confidence: 74, status: 'caution',
        title: 'Soil Health Card Reading Guide (Demo)',
        summary: 'Connect backend/vision-proxy.example.js for live OCR. Check these 4 key numbers on your card:',
        steps: [
          'pH: 6.5–7.5 is ideal. Below 6.0 (acidic) needs lime; above 8.0 (alkaline) often needs gypsum.',
          'Organic Carbon (OC): Below 0.5% means add FYM / vermicompost first before buying extra urea!',
          'NPK (Nitrogen, Phosphorus, Potassium): Follow the printed per-hectare recommendation converted via our Unit Converter.'
        ],
        organic: 'Green manuring (Dhaincha/Moong) boosts soil OC naturally for almost zero cost.',
        caution: 'DEMO MODE — Verify at soilhealth.dac.gov.in or your local KVK.'
      };
    }

    if (mode === 'bottle') {
      const matched = window.KS.PESTICIDE_LOOKUP.find((p) => q.includes(p.name.toLowerCase().split(' ')[0]));
      if (matched) {
        return {
          demo: true,
          confidence: matched.status === 'banned' ? 92 : 76,
          status: matched.status === 'banned' ? 'danger' : matched.status === 'safe' ? 'safe' : 'caution',
          title: `${matched.name} — ${matched.status.toUpperCase()}`,
          summary: matched.summary,
          steps: [
            'Check sealed cap, MRP printed on bottle (never pay above MRP!), and expiry date.',
            'Check toxicity color triangle: Red/Yellow = extreme/high poison; Blue/Green = lower hazard.',
            'Confirm your exact crop is printed on the CIB&RC leaflet inside (Insecticides Act, 1968).'
          ],
          organic: 'Ask your KVK for safer IPM / bio-pesticide options before buying high-toxicity bottles.',
          caution: 'DEMO LOOKUP — Confirm latest gazette status at ppqs.gov.in.'
        };
      }
      return {
        demo: true, confidence: 65, status: 'caution',
        title: 'Bottle Label Safety Checklist (Demo Scan)',
        summary: 'Before paying at the pesticide shop, verify these 4 rules:',
        steps: [
          '1. MRP & GST Bill: Never buy loose/unlabeled liquid or without a printed bill.',
          '2. Crop Match: Ask the dealer to show your crop name on the CIB&RC label.',
          '3. Expiry Date & Batch Number: Reject expired or tampered seals.',
          '4. Ban Check: Search the chemical name in Land & Legal → Banned Pesticide Lookup.'
        ],
        organic: 'Try neem oil, pheromone traps, or Trichoderma before strong chemical poisons.',
        caution: 'Report forced "tagging" (extra unwanted bottles with urea) to your District Agri Officer.'
      };
    }

    if (mode === 'form') {
      return {
        demo: true, confidence: 70, status: 'caution',
        title: 'Govt / Bank Form 5-Box Safety Check (Demo)',
        summary: 'Never sign or put a thumbprint before verifying these 5 boxes aloud:',
        steps: [
          '1. Purpose: Is this KCC loan, PMFBY insurance, lease, or subsidy?',
          '2. Exact Amount & Interest Rate: Ask annual % and hidden charges.',
          '3. Khasra / Survey Number: Match exactly against your RoR copy.',
          '4. Nominee & Due Date: Keep a photo copy of every signed page.',
          '5. NEVER sign blank stamp paper or share OTP / UPI PIN!'
        ],
        organic: 'Need free help reading a legal form? Dial NALSA Free Legal Aid: 15100.',
        caution: 'DEMO MODE — Do NOT upload Aadhaar/passbook photos to untrusted sites.'
      };
    }

    // Guided symptom-chip matching (even works with zero typing!)
    if (part === 'root' || sign === 'wilting') {
      return {
        demo: true, confidence: 71, status: 'caution',
        title: 'Possible Root Rot / Fungal Wilt / Water Stress (Symptom Match)',
        summary: 'Root & wilting issues often come from standing water, fungal wilt, or white grubs — foliar leaf sprays rarely fix roots!',
        steps: [
          '1. Check soil drainage first — clear waterlogged channels immediately.',
          '2. Gently pull 1 dying plant and split the stem near the soil line: dark brown ring inside suggests fungal wilt.',
          '3. Do NOT dump urea when plants are wilting — it can burn stressed roots.'
        ],
        organic: 'Soil drench with Trichoderma viride (check KVK dosage) and follow crop rotation next season.',
        caution: 'DEMO SYMPTOM GUIDE (<80%) — Confirm with KVK or free Kisan Call Centre 1800-180-1551.'
      };
    }

    if (sign === 'holes') {
      return {
        demo: true, confidence: 73, status: 'caution',
        title: 'Likely Chewing Pest / Caterpillar / Borer (Symptom Match)',
        summary: 'Holes or chewed edges indicate larvae (pod borer, semilooper, fall armyworm, or beetles).',
        steps: [
          '1. Inspect early morning inside leaf whorls or under leaves for small caterpillars/eggs.',
          '2. Set up pheromone traps (4–8/acre) to measure infestation before spending money on poison.',
          '3. Hand-pick/crush egg masses on small plots and place T-shaped bird perches.'
        ],
        organic: 'Try Neem Seed Kernel Extract (5%) or Neem Oil (3 ml/L) in evening first.',
        caution: 'DEMO SYMPTOM GUIDE (<80%) — Verify approved crop-specific label or call 1800-180-1551.'
      };
    }

    if (sign === 'curling') {
      return {
        demo: true, confidence: 72, status: 'caution',
        title: 'Possible Leaf Curl Virus / Sucking Pests (Symptom Match)',
        summary: 'Upward/downward curling often signals whiteflies, thrips, aphids, or viral mosaic transmitted by them.',
        steps: [
          '1. Tap a branch over white paper to spot tiny moving whiteflies/thrips/mites.',
          '2. Remove severely stunted/curled virus plants early so insects don’t spread it to healthy plants.',
          '3. Hang yellow (whitefly/aphid) or blue (thrips) sticky traps (8–10/acre).'
        ],
        organic: 'Spray Neem Oil + mild soap solution on leaf undersides during cool evening hours.',
        caution: 'DEMO SYMPTOM GUIDE (<80%) — Virus has no chemical cure; control vector early or call 1800-180-1551.'
      };
    }

    if (sign === 'powder' || inspection?.yellowRatio > 0.14 || sign === 'yellow' || q.includes('yellow') || q.includes('peela') || q.includes('पीला') || q.includes('rust')) {
      return {
        demo: true, confidence: 70, status: 'caution',
        title: sign === 'powder' ? 'Possible Rust / Powdery Mildew / Blight (Symptom Match)' : 'Possible Yellowing / Nutrient Stress or Rust (Demo Check)',
        summary: sign === 'powder'
          ? 'White powdery coat or orange/yellow streaks point toward fungal disease — spread accelerates in damp weather.'
          : 'Yellowing can stem from waterlogging, low nitrogen/iron, early rust fungus, or sucking pests — never spray blindly!',
        steps: [
          '1. Rub the spot lightly: orange/yellow dust on fingers strongly suggests Rust fungus.',
          '2. Check weather forecast (7-Day Weather tab): do NOT spray right before rain!',
          '3. If older lower leaves turn pale uniformly, review Soil Health Card NPK & drainage.'
        ],
        organic: 'Avoid excess urea; remove badly infected lower leaves for airflow. Neem oil helps mild early cases.',
        caution: 'DEMO CONFIDENCE 70% (<80%) — Confirm with KVK or free Kisan Call Centre 1800-180-1551 before spraying!'
      };
    }

    return {
      demo: true, confidence: 64, status: 'caution',
      title: 'Initial Plant Check (Demo Mode — Confirm Before Spraying)',
      summary: inspection
        ? `Photo compressed cleanly (${inspection.kb} KB). Pick a symptom chip on the left or deploy the Gemini Vision proxy for live AI.`
        : 'Pick a plant part & symptom chip on the left, or upload a daylight photo for guided checks.',
      steps: [
        'Inspect underside of leaves for aphids, whiteflies, mites, or fungal powder.',
        'Check root/stem collar near soil line for rotting or borer holes.',
        'Compare healthy plants vs. affected patch (spreading patch = pest/fungus; uniform whole field = water/soil).'
      ],
      organic: 'Use sticky traps, clean weeding, and balanced moisture before buying chemical bottles.',
      caution: 'Confidence <80% — Call 1800-180-1551 (FREE) or visit nearest KVK before spending money.'
    };
  }
};
