# KisanSaathi — Phased Roadmap & Live Integration Guide

**Project Location:** `C:\Users\agrim\.gemini\antigravity\scratch\kisansaathi`  
**Scope:** Pan-India (all 28 States + 8 Union Territories)  
**Architecture:** Zero-build, ultra-lightweight (~300 KB media) Progressive Web App (HTML5 + CSS3 + modular JavaScript) — runs identically via double-clicking `index.html` OR hosting on Vercel / Netlify / Firebase Hosting / GitHub Pages.

---

## Phase Breakdown

### Phase 1 — Core Pan-India MVP *(Built Now)*
- Photorealistic **2D Golden-Hour Welcome Screen** with gentle Ken Burns motion, language picker, state picker, audio greeting, and direct voice start (auto-skips on returning visits; replayable anytime).
- **Global Voice Engine & "Never Get Lost" Bottom Dock** (`Home | Back | Mic | Listen/Stop`) with Hindi/Hinglish/English intent routing, card highlight-then-slide animation, deep shortcuts (e.g. *"gehun ka mandi rate"*, *"mujhe loan lena hai"*, *"bigha ko acre"*), Auto-Speak toggle, and fallback text command box.
- **Dual Mode Home:** Simple Mode (6 bold 2D-illustrated tiles) ↔ Detailed Mode (Bento dashboard with Crop Journey timeline, weather window, mandi chart, loan gauge, legal readiness, matched schemes).
- **All 6 Working Modules:**
  1. Crop & Sustainable Growing Advisor (+ Day-by-Day Calendar, Intercropping, Organic, Germination Test, Rotation Memory, State-Aware Unit Converter, Allied Income)
  2. Smart Photo Doctor & Scanners (Plant/Weed, Soil Health Card, Pesticide Bottle, Govt/Bank Form — client-side canvas compression + blur heuristic + confidence gate + `1800-180-1551` escalation)
  3. Mandi Prices & Net Profit Comparison (gross − diesel/transport − commission, verified PIB MSP 2025-26 / 2026-27 reference benchmarks, storage/eNAM/FPO tips)
  4. Safe Loan, Profit & Banking Hub (pre-sowing break-even + `-30%` stress test, animated Loan Safety Gauge, KCC `4%*` effective vs. local moneylender `24–60%`, zero-credential public banking info & scam warnings)
  5. Government Schemes & Crop Insurance Hub (filterable, document checklists, official `.gov.in` links, PMFBY `14447` / PM-KISAN `155261`)
  6. Land Records & Farming Legal Hub (all 28 States + 8 UTs directory, RoR terminology, Mutation/Lease/EC/Inheritance/Seeds Act/Contract Farming checklists, CIB&RC pesticide safety lookup, `1930` Cybercrime, RBI Ombudsman, `15100` NALSA)
- **Live Open-Meteo Weather Adapter** (free, no API key required; graceful offline fallback).
- **Self-contained Browser Test Suite:** Open `tests/test-suite.html` in Chrome/Edge to verify all calculators, unit conversions, voice intent routing, state directory coverage, and legal lookup rules.

### Phase 2 — Real AI Scanners, OCR & Full Regional Proofreading
- Wire **Gemini Vision API** (via secure backend proxy — never expose keys in frontend JS!) into `js/lib/visionAdapter.js`.
- Add native-proofread translations for Marathi (`mr`), Punjabi (`pa`), Bengali (`bn`), Tamil (`ta`), Telugu (`te`), Gujarati (`gu`), and Kannada (`kn`).
- Add IndexedDB persistence for multi-plot field journals and push/local crop calendar reminders.
- Register `sw.js` when served over HTTPS for full offline PWA installation.

### Phase 3 — Live Govt APIs, Bhashini Voice & WhatsApp/IVR Reach
- Wire **data.gov.in / Agmarknet API** into `js/data/mandi.js` adapter with timestamp caching.
- Integrate **Bhashini** Indian-language STT/TTS + LLM intent routing for regional dialects.
- Add moderated district/crop **voice-note community** and nearest **KVK / Cold Storage / Bank / CSC** map finder.
- Optional **WhatsApp / missed-call bot** for feature-phone farmers.

### Phase 4 — Direct Selling & Allied Ecosystem
- Verified **FPO / eNAM** onboarding directories.
- **PGS-India** organic peer-inspection logbook.
- Dedicated **Dairy / Beekeeping / Mushroom / Vermicompost** budget tools & **PM-KUSUM** solar pump calculators.

---

## Important Accuracy & Security Rules
- **Never store** Aadhaar, full bank account numbers, UPI PINs, or OTPs.
- Every legal/scheme/MSP/pesticide card links its official `.gov.in` / `.nic.in` source and verification note.
- Sample Mandi prices and Demo Photo diagnoses are always explicitly labeled until live backend APIs are connected.
- Land laws and local bigha/katha units are state-specific — always verify with the local Patwari/Tehsildar or official state revenue portal.
