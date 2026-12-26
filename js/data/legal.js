/* KisanSaathi — Land Records, Farming Legal Compliance & CIB&RC Pesticide Safety Lookup
 * Educational guidance only — NOT formal legal advice. Land laws vary by state in India.
 */
window.KS = window.KS || {};

window.KS.LEGAL_GUIDES = [
  {
    id: 'ror',
    icon: '📜',
    title: 'Record of Rights (RoR) & ULPIN (Bhu-Aadhaar)',
    tag: 'safe',
    points: [
      'Always keep a latest copy of your state RoR (Khatauni / Jamabandi / 7-12 / RTC / Khatiyan) plus cadastral map (Bhu-Naksha).',
      'Check for your 14-digit ULPIN (Bhu-Aadhaar) under DILRMP — it digitally links map, survey number & ownership.',
      'Free online copies are great for checking; loans & court matters need a certified revenue copy.'
    ],
    source: { label: 'DILRMP Portal', url: 'https://dilrmp.gov.in' }
  },
  {
    id: 'mutation',
    icon: '⚠️',
    title: 'Mutation (Dakhil-Kharij / Ferfar) — Big Trap!',
    tag: 'caution',
    points: [
      'Mutation updates the revenue/tax register after sale, gift, partition, or inheritance.',
      'CRITICAL: Mutation alone does NOT create legal ownership title! Always preserve the registered Sale Deed / Partition Deed / Succession Order.',
      'For ancestral land after a death (Virasat / Fautin), apply for legal heir entry promptly so PM-KISAN, KCC & PMFBY don’t get blocked.'
    ],
    source: { label: 'Check State Bhulekh', url: 'https://dilrmp.gov.in' }
  },
  {
    id: 'lease',
    icon: '📝',
    title: 'Tenancy / Lease / Bataidari Agreement',
    tag: 'caution',
    points: [
      'Verbal leases leave tenant farmers WITHOUT KCC, PMFBY insurance, or disaster relief rights!',
      'Tenancy rules differ sharply by state (some restrict formal leasing) — verify locally before signing.',
      'Minimum Written Checklist: exact plot survey number, lease start/end dates, rent or crop share, borewell/electricity access, crop-failure sharing rule, exit notice & two witnesses.'
    ],
    source: { label: 'NALSA Legal Aid: 15100', url: 'https://nalsa.gov.in' }
  },
  {
    id: 'ec-boundary',
    icon: '📏',
    title: 'Encumbrance Check (EC) & Boundary Demarcation',
    tag: 'safe',
    points: [
      'Before buying or long-leasing land, pull an Encumbrance Certificate (EC) at the Sub-Registrar office to check existing bank mortgages or court stays.',
      'Before fencing or drilling a borewell, request official revenue boundary measurement (Medbandi / Hadd-Bandi) — never rely on verbal neighbor markings.'
    ],
    source: { label: 'DigiLocker / State SRO', url: 'https://www.digilocker.gov.in' }
  },
  {
    id: 'seeds-act',
    icon: '🌱',
    title: 'Seeds Act, 1966 — Fake Seed Protection',
    tag: 'safe',
    points: [
      'Buy ONLY sealed packets showing batch number, expiry/test date, germination % and dealer license.',
      'ALWAYS save the GST purchase bill AND empty seed packet until harvest! Without them, compensation claims for fake/failed seeds are nearly impossible.',
      'Run the 100-seed wet-cloth home test before sowing large acreage.'
    ],
    source: { label: 'SeedNet India', url: 'https://seednet.gov.in' }
  },
  {
    id: 'pesticide-law',
    icon: '🧪',
    title: 'Insecticides Act, 1968 & CIB&RC Label Law',
    tag: 'danger',
    points: [
      'Using a CIB&RC-banned pesticide or applying a cotton/paddy spray onto vegetables is illegal & toxic.',
      'Check MRP, manufacturing/expiry date, red/yellow/blue/green toxicity triangle, and approved crop list on the bottle.',
      'Report shopkeepers who force "tagging" (forcing extra unwanted bottles along with subsidized urea) to the District Agriculture Officer.',
      'Never reuse empty pesticide bottles for water, oil, or grain!'
    ],
    source: { label: 'CIB&RC (PPQS)', url: 'https://ppqs.gov.in' }
  },
  {
    id: 'contract-farming',
    icon: '🤝',
    title: 'Contract Farming Red-Flag Checklist',
    tag: 'caution',
    points: [
      'Get the full contract read aloud in your own language BEFORE putting a thumbprint or signature.',
      'Verify: minimum guaranteed price (never vague "market rate"), exact quality/size rejection rules, payment deadline in days, weather/flood force majeure clause, and dispute location.',
      'NEVER hand over original land title deeds to any private buyer!'
    ],
    source: { label: 'Free Legal Aid: 15100', url: 'https://nalsa.gov.in' }
  },
  {
    id: 'environment',
    icon: '🔥',
    title: 'Stubble Burning, Borewells & FPO/Organic Rules',
    tag: 'caution',
    points: [
      'Crop residue (parali) burning invites fines & destroys soil microbes — use Happy Seeder, mulcher, bio-decomposer, or Custom Hiring Centre subsidies.',
      'Check local groundwater authority permissions before new borewells (especially dark/over-exploited blocks).',
      'Direct selling / packaged food (honey, pickle, flour): check simple FSSAI registration. Domestic organic: PGS-India. Collective trade: FPO under Companies Act 2013 / Cooperatives.'
    ],
    source: { label: 'PGS-India Organic', url: 'https://pgsindia-ncof.gov.in' }
  },
  {
    id: 'bank-fraud',
    icon: '🛡️',
    title: 'Cyber Fraud (1930) & RBI Bank Ombudsman',
    tag: 'danger',
    points: [
      'Banks or govt officials NEVER ask for your OTP, UPI PIN, ATM CVV, or WhatsApp payment to release PM-KISAN / KCC money.',
      'Lost money to scam/fake loan app? Dial 1930 immediately (Golden Hour helps freeze accounts!) and file at cybercrime.gov.in.',
      'Bank not resolving KCC subsidy or loan complaint after 30 days? File FREE complaint with RBI Integrated Ombudsman (cms.rbi.org.in).'
    ],
    source: { label: 'RBI Ombudsman', url: 'https://cms.rbi.org.in' }
  }
];

/* Illustrative quick-reference lookup for common banned/restricted/caution chemicals under Indian CIB&RC notices.
 * Always verify live gazette notifications at https://ppqs.gov.in before purchase or spraying!
 */
window.KS.PESTICIDE_LOOKUP = [
  { name: 'Endosulfan', status: 'banned', summary: 'Banned across India (Supreme Court order / CIB&RC). Extremely toxic to humans, cattle & fish.' },
  { name: 'Monocrotophos', status: 'restricted', summary: 'Banned on vegetables & restricted high-hazard use — severe poisoning risk. Check latest CIB&RC gazette!' },
  { name: 'Carbofuran', status: 'restricted', summary: 'High-toxicity pesticide — verify exact CIB&RC formulation bans/restrictions & prefer safer alternatives.' },
  { name: 'Phorate', status: 'banned', summary: 'Prohibited/phased out by CIB&RC notifications due to acute toxicity — do NOT buy or use.' },
  { name: 'Methyl Parathion', status: 'banned', summary: 'Banned/prohibited formulation under CIB&RC — extreme hazard.' },
  { name: 'Aldicarb', status: 'banned', summary: 'Banned in India under Insecticides Act notifications.' },
  { name: 'Heptachlor', status: 'banned', summary: 'Banned outright in India — persistent toxic pollutant.' },
  { name: 'Chlordane', status: 'banned', summary: 'Banned outright in India.' },
  { name: 'DDT', status: 'restricted', summary: 'Banned for agricultural use across India (restricted strictly to vector-control public health programs).' },
  { name: 'Glyphosate', status: 'restricted', summary: 'Restricted herbicide — authorized strictly for specific approved uses/pest control operators; never spray blindly near food/water.' },
  { name: 'Paraquat Dichloride', status: 'restricted', summary: 'High-hazard herbicide — check latest CIB&RC/state ban updates before buying. Extreme swallowing fatality risk!' },
  { name: 'Tricyclazole', status: 'caution', summary: 'Check export/crop MRL & label restrictions carefully (especially Basmati paddy shipments).' },
  { name: 'Neem Oil (Azadirachtin)', status: 'safe', summary: 'Low-cost botanical bio-pesticide approved widely for organic/IPM use. Still wear basic gloves & follow label ml/L.' },
  { name: 'Trichoderma viride', status: 'safe', summary: 'Beneficial fungus bio-agent for seed treatment & soil disease protection. Safe for organic farming.' },
  { name: 'Pseudomonas fluorescens', status: 'safe', summary: 'Beneficial bio-control bacteria for wilt/blight prevention. Keep stored cool away from direct sun.' }
];
