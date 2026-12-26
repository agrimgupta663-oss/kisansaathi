# KisanSaathi — Complete Pan-India Voice-First Farming Platform

A lightweight, zero-build, offline-ready web app helping **illiterate farmers, new farmers, and family helpers** across all **28 Indian States & 8 Union Territories**.

## Quick Start (Zero Install!)
Open `index.html` directly in **Google Chrome** or **Microsoft Edge** (best for Web Speech API voice commands):
```text
file:///C:/Users/agrim/.gemini/antigravity/scratch/kisansaathi/index.html
```
Run the automated verification suite anytime:
```text
file:///C:/Users/agrim/.gemini/antigravity/scratch/kisansaathi/tests/test-suite.html
```

## Complete Feature Suite (Phases 1–3 + Ecosystem Extras)
- **Welcome Experience:** Real golden-hour 2D Indian farmland sunrise photo (Ken Burns drift), 9-language selector, state picker, audio greeting, **Proceed to Site** & **Speak to Start**.
- **Global Voice Navigation Dock:** Always-visible `[ Home | Back | 🎤 Mic | Replay/Stop | 1800-1551 ]` with Hindi/Hinglish/English + 7 regional-language intent routing, card highlight-then-slide animation, fallback text input, Auto-Speak toggle, Fast low-motion mode & interactive Audio Guide tour.
- **Dual Mode Home:** Simple Mode (6 bold 2D-illustrated tiles) ↔ Detailed Mode (Bento dashboard with Crop Journey timeline, live weather, Mandi profit preview, Loan gauge, Legal readiness & Plot reminders).
- **1. Crop & Sustainable Advisor:** 12 crops, rotation warnings, calendar, intercropping, organic tips, **Multi-Plot Farm Journal** (`IndexedDB` / `localStorage` fallback with overdue task alerts & expense/income tracker), **Live 7-Day Open-Meteo Weather & District Selector**, **100-seed germination test**, **State-aware Bigha/Katha/Kanal/Guntha/Cent/Acre & Mann/Quintal converter**, **Allied Income**, **PM-KUSUM Solar Pump Savings Calculator**, and **PGS-India Organic Conversion Checklist**.
- **2. Smart Photo Doctor & Scanners:** Plant/Weed, Soil Health Card, Pesticide Bottle & Bank/Govt Form modes — real 2G/3G image compression, blur/darkness quality gate, **zero-typing Symptom Chips**, confidence check & `1800-180-1551` escalation.
- **3. Mandi Prices & Net Profit:** Actual take-home math (`gross − round-trip diesel − loading`), **6-Week SVG Price Trend Sparkline**, verified PIB **MSP 2025–26 / 2026–27** (+ announced RMS 2027–28) benchmarks, Sell/Store signal & **1-tap WhatsApp Plan Share**.
- **4. Safe Loan & Banking Hub:** Break-even + **−30% worst-case stress test**, animated **Debt-Trap Safety Gauge**, **KCC (4%\* effective)** vs. local sahukar (`24–60%`), WhatsApp share, zero-credential public banking info & RBI Ombudsman / `1930` Cybercrime guidance.
- **5. Govt Schemes, Nearby Hubs, Community & Helplines:** Filterable schemes + official `.gov.in` links, **1-tap Nearby KVK / APMC / Cold Storage / Soil Lab / Bank / CSC / CHC / FPO Google Maps Finder**, **Local-First Community Voice-Note Q&A Board** (with `MediaRecorder` + anti-scam moderation filter), and direct-dial helplines (`1800-180-1551`, `14447`, `155261`, `1930`, `15100`).
- **6. Land Records & Farming Legal Hub:** All **36 States/UTs** directory (`Khatauni`, `Jamabandi`, `7/12`, `RTC`, `Khatiyan`, `Patta`, etc.), Mutation/Lease/EC/Seeds Act/Contract Farming/Stubble checklists & interactive **CIB&RC Pesticide Ban & Safety Lookup**.

## Optional Live Production Backend Proxies (`backend/`)
Never expose API keys in frontend JS! Deploy any of these free-tier Cloudflare Worker templates and set their URL in `index.html`:
- `backend/vision-proxy.example.js` → `window.KS_VISION_PROXY_URL` (live **Gemini Vision** AI diagnosis/OCR)
- `backend/mandi-proxy.example.js` → `window.KS_MANDI_PROXY_URL` (live **data.gov.in / Agmarknet** mandi auctions)
- `backend/bhashini-proxy.example.js` → `window.KS_BHASHINI_PROXY_URL` (live **Bhashini ULCA** 22-language voice/translation)

## Free Deployment Options
Upload this exact folder (zero build step!) to **Firebase Hosting**, **Netlify Drop**, **Cloudflare Pages**, or **GitHub Pages** — HTTPS unlocks full Service Worker offline installation (`sw.js`) & `IndexedDB` persistence automatically!

## Honest Pre-Launch Production Checklist
- Native agronomy proofreading of the 7 regional UI packs (`mr`, `pa`, `bn`, `ta`, `te`, `gu`, `kn`) & deep legal translations.
- Connect a moderated backend database before opening the Community Voice-Note Board to public users.
- Always keep the legal/AI disclaimers and zero-credential banking safety rules active.
