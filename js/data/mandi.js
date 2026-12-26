/* KisanSaathi — Mandi Reference Data & Verified PIB MSP Benchmarks
 * MSP values reflect Government of India PIB announcements (KMS 2025–26 & 2026–27; RMS 2025–26, 2026–27 & late-2026 RMS 2027–28).
 * Mandi market rows are CLEARLY LABELED SAMPLE REFERENCE DATA — verify live daily auctions at enam.gov.in / agmarknet.gov.in!
 */
window.KS = window.KS || {};

window.KS.MSP_BENCHMARKS = {
  wheat:     { msp: 2585, seasonNote: 'RMS 2026–27: ₹2,585/qtl (RMS 2027–28 announced: ₹2,610/qtl)' },
  paddy:     { msp: 2441, seasonNote: 'KMS 2026–27 Common: ₹2,441/qtl (Grade A: ₹2,461/qtl)' },
  mustard:   { msp: 6200, seasonNote: 'RMS 2026–27: ₹6,200/qtl (RMS 2027–28 announced: ₹6,613/qtl)' },
  chana:     { msp: 5875, seasonNote: 'RMS 2026–27: ₹5,875/qtl (RMS 2027–28 announced: ₹5,958/qtl)' },
  maize:     { msp: 2410, seasonNote: 'KMS 2026–27: ₹2,410/qtl' },
  soybean:   { msp: 5708, seasonNote: 'KMS 2026–27 Yellow: ₹5,708/qtl' },
  groundnut: { msp: 7517, seasonNote: 'KMS 2026–27: ₹7,517/qtl' },
  cotton:    { msp: 8267, seasonNote: 'KMS 2026–27 Medium Staple: ₹8,267/qtl (Long: ₹8,667/qtl)' },
  tur:       { msp: 8450, seasonNote: 'KMS 2026–27 Arhar: ₹8,450/qtl' },
  onion:     { msp: null, seasonNote: 'No fixed statutory MSP (check NAFED/NCCF market intervention when prices dip)' },
  tomato:    { msp: null, seasonNote: 'No fixed statutory MSP — perishables move daily! Grade by firmness & color.' },
  sugarcane: { msp: 340,  seasonNote: 'Reference FRP zone benchmark — check latest state SAP / mill slip for exact rate.' }
};

/* Sample comparative mandis (distance in km, quoted price/qtl, loading/misc per qtl, trend) */
window.KS.SAMPLE_MANDIS = {
  wheat: [
    { name: 'Local Town Mandi (Nearest)', distanceKm: 12, pricePerQtl: 2540, loadingPerQtl: 20, trend: 'stable', eNam: true },
    { name: 'District Main Mandi', distanceKm: 42, pricePerQtl: 2675, loadingPerQtl: 25, trend: 'up', eNam: true },
    { name: 'Big City / Terminal Mandi', distanceKm: 95, pricePerQtl: 2740, loadingPerQtl: 30, trend: 'up', eNam: true },
    { name: 'Govt MSP Procurement Centre', distanceKm: 18, pricePerQtl: 2585, loadingPerQtl: 10, trend: 'fixed', eNam: false }
  ],
  paddy: [
    { name: 'Local Town Mandi', distanceKm: 10, pricePerQtl: 2360, loadingPerQtl: 20, trend: 'stable', eNam: false },
    { name: 'District Main Mandi', distanceKm: 38, pricePerQtl: 2510, loadingPerQtl: 25, trend: 'up', eNam: true },
    { name: 'Rice Mill / FPO Direct', distanceKm: 28, pricePerQtl: 2495, loadingPerQtl: 12, trend: 'up', eNam: false },
    { name: 'Govt MSP Procurement Centre', distanceKm: 16, pricePerQtl: 2441, loadingPerQtl: 10, trend: 'fixed', eNam: false }
  ],
  mustard: [
    { name: 'Local Town Mandi', distanceKm: 14, pricePerQtl: 6100, loadingPerQtl: 25, trend: 'stable', eNam: true },
    { name: 'Oilseed Hub Mandi', distanceKm: 55, pricePerQtl: 6420, loadingPerQtl: 30, trend: 'up', eNam: true },
    { name: 'District Main Mandi', distanceKm: 32, pricePerQtl: 6260, loadingPerQtl: 25, trend: 'up', eNam: true }
  ],
  chana: [
    { name: 'Local Town Mandi', distanceKm: 12, pricePerQtl: 5790, loadingPerQtl: 25, trend: 'stable', eNam: true },
    { name: 'Dal Mill Direct / FPO', distanceKm: 24, pricePerQtl: 5980, loadingPerQtl: 15, trend: 'up', eNam: false },
    { name: 'Major City Mandi', distanceKm: 78, pricePerQtl: 6080, loadingPerQtl: 30, trend: 'up', eNam: true }
  ],
  soybean: [
    { name: 'Local Town Mandi', distanceKm: 15, pricePerQtl: 5520, loadingPerQtl: 25, trend: 'down', eNam: true },
    { name: 'District Processing Hub', distanceKm: 44, pricePerQtl: 5790, loadingPerQtl: 25, trend: 'up', eNam: true },
    { name: 'Govt MSP Centre', distanceKm: 20, pricePerQtl: 5708, loadingPerQtl: 10, trend: 'fixed', eNam: false }
  ],
  cotton: [
    { name: 'Local Ginning Mandi', distanceKm: 18, pricePerQtl: 8100, loadingPerQtl: 35, trend: 'stable', eNam: false },
    { name: 'CCI / MSP Centre', distanceKm: 26, pricePerQtl: 8267, loadingPerQtl: 15, trend: 'fixed', eNam: false },
    { name: 'District Cotton Market', distanceKm: 62, pricePerQtl: 8490, loadingPerQtl: 40, trend: 'up', eNam: true }
  ],
  maize: [
    { name: 'Local Haat / Mandi', distanceKm: 10, pricePerQtl: 2300, loadingPerQtl: 20, trend: 'down', eNam: false },
    { name: 'Poultry Feed / Ethanol Buyer', distanceKm: 34, pricePerQtl: 2490, loadingPerQtl: 18, trend: 'up', eNam: false },
    { name: 'District eNAM Mandi', distanceKm: 48, pricePerQtl: 2460, loadingPerQtl: 25, trend: 'stable', eNam: true }
  ],
  groundnut: [
    { name: 'Local Mandi', distanceKm: 16, pricePerQtl: 7350, loadingPerQtl: 30, trend: 'stable', eNam: true },
    { name: 'Regional Oilseed Mandi', distanceKm: 52, pricePerQtl: 7690, loadingPerQtl: 35, trend: 'up', eNam: true },
    { name: 'Govt MSP Centre', distanceKm: 22, pricePerQtl: 7517, loadingPerQtl: 15, trend: 'fixed', eNam: false }
  ],
  tur: [
    { name: 'Local Mandi', distanceKm: 14, pricePerQtl: 8250, loadingPerQtl: 25, trend: 'stable', eNam: true },
    { name: 'District Pulse Market', distanceKm: 46, pricePerQtl: 8680, loadingPerQtl: 30, trend: 'up', eNam: true },
    { name: 'FPO Aggregation Buyer', distanceKm: 20, pricePerQtl: 8560, loadingPerQtl: 15, trend: 'up', eNam: false }
  ],
  onion: [
    { name: 'Local Subzi Mandi', distanceKm: 12, pricePerQtl: 1850, loadingPerQtl: 40, trend: 'down', eNam: true },
    { name: 'District Main Mandi', distanceKm: 35, pricePerQtl: 2150, loadingPerQtl: 45, trend: 'up', eNam: true },
    { name: 'Metro Wholesale Mandi', distanceKm: 110, pricePerQtl: 2420, loadingPerQtl: 60, trend: 'up', eNam: true }
  ],
  tomato: [
    { name: 'Local Morning Mandi', distanceKm: 8, pricePerQtl: 1400, loadingPerQtl: 50, trend: 'stable', eNam: false },
    { name: 'District Wholesale Hub', distanceKm: 30, pricePerQtl: 1720, loadingPerQtl: 65, trend: 'up', eNam: true },
    { name: 'Distant City Market', distanceKm: 85, pricePerQtl: 1980, loadingPerQtl: 90, trend: 'up', eNam: true }
  ],
  sugarcane: [
    { name: 'Nearest Sugar Mill Gate', distanceKm: 14, pricePerQtl: 360, loadingPerQtl: 12, trend: 'fixed', eNam: false },
    { name: 'Mill Out-Centre Weighing', distanceKm: 8, pricePerQtl: 348, loadingPerQtl: 8, trend: 'fixed', eNam: false },
    { name: 'Jaggery / Gur Crusher Unit', distanceKm: 18, pricePerQtl: 385, loadingPerQtl: 18, trend: 'up', eNam: false }
  ]
};

window.KS.SELLING_TIPS = [
  { icon: '⚖️', title: 'Check Electronic Weighing', text: 'Always insist on a printed weighment slip (parchi) inside APMC/eNAM mandis.' },
  { icon: '💧', title: 'Clean & Dry = Higher Grade', text: 'Just 2–3% extra moisture or dust can cut ₹150–₹400 per quintal. Dry on clean tarpaulin!' },
  { icon: '🤝', title: 'Sell Jointly via FPO', text: 'Combining loads with 5–10 neighbors slashes per-quintal diesel & boosts bargaining power.' },
  { icon: '🏚️', title: 'Warehouse Receipt (WDRA)', text: 'For grains/pulses when prices crash at harvest, registered warehouses let you store safely and get short-term pledge finance instead of distress selling.' }
];
