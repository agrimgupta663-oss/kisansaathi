/* KisanSaathi — Verified Government Schemes, Banking Rules & Official Helplines
 * Never stores personal bank account numbers, Aadhaar, UPI PINs, or OTPs.
 * Last Verified: 2026 (confirm latest eligibility & circulars on official .gov.in portals!)
 */
window.KS = window.KS || {};

window.KS.HELPLINES = [
  { name: 'Kisan Call Centre (Free Advisory)', number: '1800-180-1551', alt: '1551 (BSNL)', desc: '24/7 multilingual agri advice across India', tag: 'safe' },
  { name: 'PMFBY Crop Insurance (Krishi Rakshak)', number: '14447', alt: 'WhatsApp: 7065514447', desc: 'Report crop loss, claim status & grievances', tag: 'caution' },
  { name: 'PM-KISAN Helpline', number: '155261', alt: '011-24300606', desc: 'Installment status, eKYC & profile issues', tag: 'safe' },
  { name: 'Cyber Financial Fraud Helpline', number: '1930', alt: 'cybercrime.gov.in', desc: 'Call immediately for OTP / fake loan app / bank scams', tag: 'danger' },
  { name: 'NALSA Free Legal Aid Helpline', number: '15100', alt: 'nalsa.gov.in', desc: 'Free legal advice for eligible farmers & families', tag: 'neutral' }
];

window.KS.SCHEMES = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Income Support)',
    category: 'income',
    benefit: '₹6,000 / year (3 equal installments via DBT)',
    who: ['owner', 'woman'],
    maxAcres: 999,
    docs: ['Aadhaar card (linked to mobile for eKYC)', 'State land record (Khatauni / Jamabandi / 7-12 / RTC)', 'Aadhaar-seeded bank passbook'],
    warning: 'Fake SMS/WhatsApp links promise instant PM-KISAN cash — ONLY check official pmkisan.gov.in!',
    url: 'https://pmkisan.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC / MISS)',
    category: 'credit',
    benefit: '7% nominal rate → 4% effective p.a.* with timely repayment (up to ₹3L short-term subvention framework; collateral-free up to ₹2L)',
    who: ['owner', 'tenant', 'allied', 'woman'],
    maxAcres: 999,
    docs: ['KCC application form', 'Identity & address proof', 'Land record OR written lease / JLG certificate (for tenants)', 'Recent crop plan'],
    warning: 'Also covers Dairy, Poultry & Fisheries! Repayment within 1 year unlocks the 3% Prompt Repayment Incentive (4% effective*). Verify latest RBI/bank circular for enhanced limit norms.',
    url: 'https://agricoop.nic.in',
    lastVerified: '2026'
  },
  {
    id: 'pmfby',
    name: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    category: 'insurance',
    benefit: 'Low farmer premium (~2% Kharif, ~1.5% Rabi, ~5% commercial/horticulture) protecting against drought, flood, hail & post-harvest loss',
    who: ['owner', 'tenant', 'woman'],
    maxAcres: 999,
    docs: ['Land record / written tenancy agreement', 'Sowing certificate / crop details', 'Bank passbook copy', 'Aadhaar'],
    warning: 'Report localized crop damage (hail/waterlogging/landslide) within 72 hours via Krishi Rakshak helpline 14447 or Crop Insurance app!',
    url: 'https://pmfby.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'shc',
    name: 'Soil Health Card Scheme',
    category: 'input',
    benefit: 'Free/subsidized lab testing of soil NPK, pH & micronutrients + tailored fertilizer recommendation',
    who: ['owner', 'tenant', 'fpo', 'woman'],
    maxAcres: 999,
    docs: ['Plot survey/Khasra number', 'Farmer name & mobile', 'Soil sample collected from 5–6 spots in field'],
    warning: 'Saves thousands on unnecessary urea/DAP every season.',
    url: 'https://soilhealth.dac.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'pm-kusum',
    name: 'PM-KUSUM (Solar Water Pumps)',
    category: 'infra',
    benefit: 'Subsidized standalone solar agricultural pumps & solarizing existing grid pumps (slashes diesel bills!)',
    who: ['owner', 'fpo', 'woman'],
    maxAcres: 999,
    docs: ['Land record', 'Aadhaar & bank passbook', 'Existing water source proof', 'State nodal portal application'],
    warning: 'Apply ONLY via official state energy/agriculture portal listed on MNRE/PM-KUSUM — beware private agents asking cash upfront.',
    url: 'https://pmkusum.mnre.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'pmksy',
    name: 'PMKSY — Per Drop More Crop (Drip/Sprinkler)',
    category: 'infra',
    benefit: 'Subsidy for micro-irrigation (drip & sprinkler) — saves ~40–50% water & boosts yield',
    who: ['owner', 'tenant', 'woman'],
    maxAcres: 12.5,
    docs: ['Land record (or eligible lease)', 'Water source proof', 'Approved vendor quotation', 'Aadhaar & passbook'],
    warning: 'Check state agriculture/horticulture portal for higher subsidy slabs for small & marginal farmers (≤5 acres).',
    url: 'https://pmksy.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'enam',
    name: 'eNAM (National Agriculture Market)',
    category: 'market',
    benefit: 'Free online mandi trading across states for transparent e-auction pricing & direct bank settlement',
    who: ['owner', 'tenant', 'fpo', 'woman'],
    maxAcres: 999,
    docs: ['Farmer ID / Aadhaar', 'Bank account details (entered ONLY on official eNAM / mandi desk)', 'Mandi gate registration'],
    warning: 'Always verify eNAM registration directly at your APMC mandi helpdesk or official enam.gov.in.',
    url: 'https://enam.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'pkvy',
    name: 'PKVY & PGS-India (Organic Farming Support)',
    category: 'organic',
    benefit: 'Cluster support, training & low-cost peer organic certification (PGS-India) for domestic selling',
    who: ['owner', 'tenant', 'fpo', 'woman'],
    maxAcres: 999,
    docs: ['Group/cluster formation (local farmers)', 'Field organic conversion logbook', 'Plot identity'],
    warning: 'Export organic needs separate NPOP third-party certification — PGS-India is best for Indian markets.',
    url: 'https://pgsindia-ncof.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'agristack',
    name: 'AgriStack Farmer ID (Kisan Pehchaan Patra)',
    category: 'digital',
    benefit: 'Unified digital Farmer ID linking Aadhaar & state land record for faster PM-KISAN, KCC, PMFBY & MSP',
    who: ['owner', 'woman'],
    maxAcres: 999,
    docs: ['Aadhaar linked with phone', 'State land record (RoR)', 'Visit CSC / Panchayat camp or state AgriStack portal'],
    warning: 'Never pay extra cash to middlemen — official camp/CSC fees are fixed and nominal.',
    url: 'https://agristack.gov.in',
    lastVerified: '2026'
  },
  {
    id: 'fpo',
    name: 'FPO Scheme (Farmer Producer Organisations)',
    category: 'market',
    benefit: 'Equity grant, credit guarantee & collective buying/selling power through SFAC / NABARD / NCDC',
    who: ['fpo', 'owner', 'tenant', 'woman'],
    maxAcres: 999,
    docs: ['Group of farmers', 'Company Act 2013 or Cooperative Act registration', 'Minutes & member KYC at bank/registrar'],
    warning: 'Joining a healthy local FPO is often much safer and faster for a beginner than starting alone.',
    url: 'https://sfacindia.com',
    lastVerified: '2026'
  }
];

window.KS.BANK_SAFETY_INFO = [
  { name: 'Public Sector Banks (SBI, PNB, BoB, Canara, etc.)', rateNote: 'KCC eligible under MISS (4% effective* if repaid on time within eligible ₹3L framework)', tip: 'Lowest interest & RBI Ombudsman protection.' },
  { name: 'Regional Rural Banks (RRBs)', rateNote: 'KCC & SHG loans eligible under govt interest subvention', tip: 'Often closest branch in village clusters with local language staff.' },
  { name: 'Primary Agricultural Credit Societies (PACS) / Cooperative Banks', rateNote: 'Short-term crop loans + seed/fertilizer supplies locally', tip: 'Ask for written receipt for every cash repayment!' },
  { name: 'Local Moneylenders / Unregistered Loan Apps', rateNote: 'Often 24%–60%+ per year + hidden penalties (DEBT TRAP!)', tip: 'Avoid completely! Report harassing illegal apps immediately to Cyber Helpline 1930.' }
];
