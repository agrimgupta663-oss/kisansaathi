/* KisanSaathi — Pan-India Crop Advisor, Sustainable Practices & Allied Income Dataset
 * Practical farmer-facing guidance. Always verify doses with exact product label & local KVK.
 */
window.KS = window.KS || {};

window.KS.CROPS = [
  {
    id: 'wheat',
    name: 'Wheat (गेहूँ)',
    seasons: ['rabi'],
    soils: ['loamy', 'clay', 'alluvial'],
    water: 'medium',
    durationDays: 125,
    yieldQPerAcre: 18,
    typicalCostPerAcre: 16000,
    seedKgPerAcre: '40–45 kg/acre',
    intercrop: 'Mustard (9:1 row ratio) or Chickpea for extra income + pest barrier.',
    rotationWarn: 'Avoid wheat-after-paddy every year without green manure or pulses — include Moong in Zaid to rebuild soil nitrogen.',
    organic: 'Apply 2–3 tonnes vermicompost/FYM during prep; seed treat with Trichoderma (4 g/kg); spray neem oil (3 ml/L) if early aphids appear.',
    spraySafety: 'Avoid unnecessary preventive sprays. Keep 15–20 day pre-harvest interval (PHI) for any approved fungicide; wear mask & gloves.',
    calendar: [
      { day: 'Day 1', title: 'Field Prep & Germination Test', detail: 'Test 100 seeds on wet cloth (aim for ≥85% sprouting). Mix FYM & basal dose after Soil Health Card check.' },
      { day: 'Day 21', title: 'CRI First Watering', detail: 'Most critical stage! Give light irrigation + first split nitrogen top-dressing if recommended.' },
      { day: 'Day 45', title: 'Weed Check & Second Water', detail: 'Hand-weed early or remove Phalaris minor before it spreads seeds. Inspect leaves for yellow stripes.' },
      { day: 'Day 75–90', title: 'Flowering & Grain Filling', detail: 'Maintain moisture without waterlogging; avoid spraying during hot afternoon sun.' },
      { day: 'Day 120–130', title: 'Harvest & Safe Storage', detail: 'Harvest when golden & grain moisture ~12–14%. Dry in sun before sealing airtight sacks; avoid stubble burning!' }
    ]
  },
  {
    id: 'paddy',
    name: 'Paddy / Rice (धान)',
    seasons: ['kharif'],
    soils: ['clay', 'loamy', 'alluvial'],
    water: 'high',
    durationDays: 130,
    yieldQPerAcre: 22,
    typicalCostPerAcre: 21000,
    seedKgPerAcre: '8–12 kg/acre (transplanted)',
    intercrop: 'Grow Azolla fern in standing water (free nitrogen + cattle feed) or bund-plant pulses like Tur/Moong.',
    rotationWarn: 'Continuous paddy depletes groundwater & creates hardpan. Rotate with Mustard, Gram, or Wheat + summer Moong.',
    organic: 'Use Jeevaamrit/FYM, pheromone traps for stem borer (5/acre), neem cake at puddling, and Alternate Wetting & Drying (AWD) to save ~25% water.',
    spraySafety: 'Do NOT use crop-prohibited sprays near fish ponds/canals. Maintain label PHI before harvest.',
    calendar: [
      { day: 'Day 1', title: 'Nursery & Seed Treatment', detail: 'Use salt-water flotation to drop empty seeds. Treat with approved bio-agent (Pseudomonas/Trichoderma).' },
      { day: 'Day 25', title: 'Transplanting', detail: 'Transplant 2–3 young seedlings per hill with clean spacing (20×15 cm) for airflow & fewer diseases.' },
      { day: 'Day 45', title: 'Tillering & Cono-Weeder', detail: 'Keep shallow water (AWD) instead of deep flooding. Remove weeds early.' },
      { day: 'Day 80', title: 'Panicle Initiation', detail: 'Check underside of leaves for brown plant hopper (BPH) and stem borer.' },
      { day: 'Day 125–135', title: 'Drain, Harvest & Dry', detail: 'Drain field 10 days before harvest. Dry grain safely to <14% moisture for MSP procurement.' }
    ]
  },
  {
    id: 'mustard',
    name: 'Mustard (सरसों)',
    seasons: ['rabi'],
    soils: ['loamy', 'sandy', 'alluvial', 'black'],
    water: 'low',
    durationDays: 115,
    yieldQPerAcre: 7.5,
    typicalCostPerAcre: 9500,
    seedKgPerAcre: '1.5–2 kg/acre',
    intercrop: 'Excellent with Wheat (9:1), Potato, or Chickpea — plus attracts honeybees for bonus income!',
    rotationWarn: 'Avoid repeating brassica crops on the same plot yearly to prevent white rust & soil diseases.',
    organic: 'Yellow sticky traps (8/acre) for aphids, neem seed kernel extract (5%) before flowering, and sulphur-rich compost.',
    spraySafety: 'NEVER spray insecticides while honeybees are actively visiting flowers (morning hours)! Prefer evening only if threshold crossed.',
    calendar: [
      { day: 'Day 1', title: 'Sowing & Line Spacing', detail: 'Sow shallow (3–4 cm) in lines 30–45 cm apart. Thin overcrowded plants at Day 15.' },
      { day: 'Day 30–35', title: 'Pre-Flowering Water', detail: 'One timely irrigation boosts pod count dramatically in low-water farms.' },
      { day: 'Day 55–65', title: 'Flowering & Bee Care', detail: 'Watch for aphids on top shoots; try soap-water/neem spray first.' },
      { day: 'Day 80', title: 'Pod Filling', detail: 'Second light water if dry winter. Check for white spots under leaves.' },
      { day: 'Day 110–120', title: 'Harvest Before Shattering', detail: 'Harvest early morning when ~75% pods turn yellow-brown to avoid seed drop.' }
    ]
  },
  {
    id: 'soybean',
    name: 'Soybean (सोयाबीन)',
    seasons: ['kharif'],
    soils: ['black', 'loamy'],
    water: 'medium',
    durationDays: 100,
    yieldQPerAcre: 8,
    typicalCostPerAcre: 12000,
    seedKgPerAcre: '25–30 kg/acre',
    intercrop: 'Soybean + Tur (Arhar) in 4:2 strips — protects income if heavy rain harms one crop!',
    rotationWarn: 'Follow with Rabi Gram/Wheat. Rhizobium roots naturally enrich nitrogen for the next crop.',
    organic: 'Seed coat with Rhizobium + PSB culture before sowing (low cost, huge boost). Use bird perches & pheromone traps.',
    spraySafety: 'Read CIB&RC crop label carefully — never mix 3 random bottles together ("cocktail spray" burns leaves & wastes money).',
    calendar: [
      { day: 'Day 1', title: 'Raised-Bed / Ridge Sowing', detail: 'Sowing on Broad Bed Furrow (BBF) protects against both drought and waterlogging!' },
      { day: 'Day 20', title: 'Weed-Free Window', detail: 'Keep lines weed-free during Days 15–35 so pods form cleanly.' },
      { day: 'Day 45', title: 'Flowering Watch', detail: 'Check leaves for green semilooper or girdle beetle; tap plants gently to count pests before spraying.' },
      { day: 'Day 75', title: 'Pod Filling Moisture', detail: 'Protective light irrigation if monsoon breaks early.' },
      { day: 'Day 95–105', title: 'Harvest & Dry', detail: 'Harvest before pods split. Dry gently to preserve seed germination value.' }
    ]
  },
  {
    id: 'cotton',
    name: 'Cotton (कपास)',
    seasons: ['kharif'],
    soils: ['black', 'loamy', 'sandy'],
    water: 'medium',
    durationDays: 165,
    yieldQPerAcre: 8.5,
    typicalCostPerAcre: 24000,
    seedKgPerAcre: '1.5–2 kg/acre (hybrid packets)',
    intercrop: 'Marigold trap crop on borders + Moong/Cowpea between wide rows.',
    rotationWarn: 'Cotton is input-heavy — rotate with Pulses, Maize, or Soybean to break pink bollworm cycle.',
    organic: 'Install pink bollworm pheromone traps (8/acre) from Day 45. Destroy old cotton stalks promptly after last picking.',
    spraySafety: 'Follow strict CIB&RC banned/restricted list! Always wear full protective clothing during spraying; avoid high-risk poison cocktails.',
    calendar: [
      { day: 'Day 1', title: 'Certified Seed & Trap Border', detail: 'Keep seed bill & packet barcode (Seeds Act proof). Avoid unauthorized illegal seed packets.' },
      { day: 'Day 30', title: 'Gap Filling & Weeding', detail: 'Ensure healthy spacing & check for whitefly/thrips.' },
      { day: 'Day 50–60', title: 'Square Formation & Traps', detail: 'Monitor rosette flowers for pink bollworm.' },
      { day: 'Day 100', title: 'Boll Development', detail: 'Balanced potash nutrition; avoid excess urea which invites sucking pests.' },
      { day: 'Day 145–175', title: 'Clean Picking & Stalk Clear', detail: 'Pick dry cotton mid-morning into clean cotton sacks (not plastic) for best Mandi rate.' }
    ]
  },
  {
    id: 'chana',
    name: 'Chickpea / Chana (चना)',
    seasons: ['rabi'],
    soils: ['black', 'loamy', 'red', 'sandy'],
    water: 'low',
    durationDays: 105,
    yieldQPerAcre: 7.5,
    typicalCostPerAcre: 10000,
    seedKgPerAcre: '25–30 kg/acre',
    intercrop: 'Chana + Mustard or Linseed (4:1) — cuts wilt risk and improves profit.',
    rotationWarn: 'Ideal soil-builder crop! Fixes free nitrogen — best crop after Cotton, Paddy, or Maize.',
    organic: 'Seed treat with Rhizobium + Trichoderma; place T-shaped bird perches (10/acre) so birds naturally eat pod borers; spray Neem Extract at pod stage.',
    spraySafety: 'Do not over-irrigate chana — wet roots trigger fungal wilt faster.',
    calendar: [
      { day: 'Day 1', title: 'Deep Plough & Treated Seed', detail: 'Sow at 6–8 cm depth in conserved moisture.' },
      { day: 'Day 30', title: 'Nipping (Khuntai)', detail: 'Lightly pinch top tender tips around Day 30–35 to trigger more branches & pods!' },
      { day: 'Day 45–50', title: 'Pre-Flowering Moisture', detail: 'Avoid flooding; light irrigation only if soil cracks dry.' },
      { day: 'Day 70', title: 'Pod Borer Check', detail: 'Check with pheromone traps (4/acre) before spending money on chemical sprays.' },
      { day: 'Day 100–110', title: 'Harvest & Dry', detail: 'Harvest when leaves yellow and pods rattle dry.' }
    ]
  },
  {
    id: 'maize',
    name: 'Maize / Corn (मक्का)',
    seasons: ['kharif', 'rabi', 'zaid'],
    soils: ['loamy', 'red', 'sandy', 'alluvial'],
    water: 'medium',
    durationDays: 105,
    yieldQPerAcre: 24,
    typicalCostPerAcre: 14500,
    seedKgPerAcre: '7–8 kg/acre',
    intercrop: 'Maize + Cowpea / Soybean / Beans — maximizes space and protects soil moisture.',
    rotationWarn: 'Watch out for Fall Armyworm — rotate with non-host pulses next season.',
    organic: 'Push-Pull method (border Napier grass), soil/ash in whorl for early Fall Armyworm larvae, neem oil spray in evening.',
    spraySafety: 'Direct approved spray carefully into central whorl only when threshold reached; keep cattle away per label PHI.',
    calendar: [
      { day: 'Day 1', title: 'Ridge Sowing & Drainage', detail: 'Maize hates standing water — keep drainage furrows open.' },
      { day: 'Day 18–25', title: 'Fall Armyworm Check', detail: 'Look inside the central leaf whorl for ragged pin-holes and sawdust-like frass.' },
      { day: 'Day 40', title: 'Earthing Up', detail: 'Soil around base keeps stalks upright against wind.' },
      { day: 'Day 60–70', title: 'Tasseling / Silking', detail: 'Protect moisture at this critical pollination stage!' },
      { day: 'Day 100–110', title: 'Cob Harvest & Shelling', detail: 'Dry cobs cleanly before bagging to prevent aflatoxin fungus.' }
    ]
  },
  {
    id: 'groundnut',
    name: 'Groundnut (मूंगफली)',
    seasons: ['kharif', 'zaid'],
    soils: ['sandy', 'red', 'loamy'],
    water: 'low',
    durationDays: 115,
    yieldQPerAcre: 10,
    typicalCostPerAcre: 16500,
    seedKgPerAcre: '40–45 kg kernels/acre',
    intercrop: 'Groundnut + Tur (3:1 or 6:1) for drought insurance & bonus protein crop.',
    rotationWarn: 'Do not repeat groundnut continuously on same soil to prevent root rot and white grub.',
    organic: 'Apply gypsum at flowering/pegging (helps empty pods fill!), seed treat with Trichoderma + Rhizobium.',
    spraySafety: 'Ensure good drying after harvest — damp groundnuts grow toxic aflatoxin mold rejected by buyers.',
    calendar: [
      { day: 'Day 1', title: 'Shell Carefully & Treat', detail: 'Don’t damage red kernel skin during shelling; treat before sowing.' },
      { day: 'Day 30', title: 'Weeding + Stop Deep Hoeing', detail: 'Once pegs enter soil (~Day 40), stop disturbing soil near roots.' },
      { day: 'Day 45', title: 'Pegging & Gypsum', detail: 'Light soil moisture + gypsum helps pods develop heavy kernels.' },
      { day: 'Day 80', title: 'Leaf Spot Check', detail: 'Monitor brown tikka spots on older leaves.' },
      { day: 'Day 110–120', title: 'Harvest & Shade-Dry', detail: 'Pull test plants — inside of shell turns dark brown/spotted when ready.' }
    ]
  },
  {
    id: 'tur',
    name: 'Tur / Arhar (अरहर दाल)',
    seasons: ['kharif'],
    soils: ['black', 'red', 'loamy'],
    water: 'low',
    durationDays: 165,
    yieldQPerAcre: 6.5,
    typicalCostPerAcre: 9500,
    seedKgPerAcre: '5–6 kg/acre',
    intercrop: 'Classic hero intercrop! Pair with Soybean, Groundnut, Maize, or Moong.',
    rotationWarn: 'Deep taproot loosens hard soil naturally — wonderful rotational anchor crop.',
    organic: 'Drip/border planting, pheromone traps for pod borer, neem spray + bird perches.',
    spraySafety: 'Tall bushes require extra eye/face protection during spraying — always spray downwind.',
    calendar: [
      { day: 'Day 1', title: 'Wide-Row Sowing', detail: 'Leave wide rows (90–120 cm) and fit a quick 65-day Moong crop between lines!' },
      { day: 'Day 35', title: 'Topping Option', detail: 'Lightly pinch apical bud in rainy tracts to grow stronger side branches.' },
      { day: 'Day 90', title: 'Flowering Moisture', detail: 'One life-saving irrigation at flowering doubles pod retention.' },
      { day: 'Day 125', title: 'Pod Borer Management', detail: 'Inspect flowers & young pods every 5 days.' },
      { day: 'Day 160–175', title: 'Harvest & Dry', detail: 'Store dry pulse seeds with dried neem leaves in airtight drums.' }
    ]
  },
  {
    id: 'onion',
    name: 'Onion (प्याज़)',
    seasons: ['rabi', 'kharif'],
    soils: ['loamy', 'black', 'red'],
    water: 'medium',
    durationDays: 120,
    yieldQPerAcre: 85,
    typicalCostPerAcre: 32000,
    seedKgPerAcre: '3.5–4 kg/acre (nursery)',
    intercrop: 'Avoid deep-rooted companions; border marigold helps thrips monitoring.',
    rotationWarn: 'High fungal risk if repeated yearly — rotate with Maize, Pulses, or Groundnut.',
    organic: 'Raised beds for drainage, blue sticky traps for thrips (10/acre), drip irrigation cuts rot & doubles shelf-life!',
    spraySafety: 'Stop nitrogen & irrigation 15–20 days before harvest so bulbs cure and store longer without rotting.',
    calendar: [
      { day: 'Day 1', title: 'Raised Nursery Bed', detail: 'Protect young nursery seedlings from damping-off rot with drainage.' },
      { day: 'Day 40', title: 'Transplant Healthy Sets', detail: 'Avoid waterlogging; space 15×10 cm.' },
      { day: 'Day 65', title: 'Bulb Formation', detail: 'Check inner leaves for silvery thrips streaks.' },
      { day: 'Day 100', title: 'Stop Water (Curing)', detail: 'Let tops bend naturally ("neck fall") before pulling.' },
      { day: 'Day 115–125', title: 'Shade Cure & Grade', detail: 'Cure in shade for 10–12 days with airflow; sell damaged bulbs first, store firm ones.' }
    ]
  },
  {
    id: 'tomato',
    name: 'Tomato (टमाटर)',
    seasons: ['rabi', 'kharif', 'zaid'],
    soils: ['loamy', 'red', 'sandy'],
    water: 'medium',
    durationDays: 110,
    yieldQPerAcre: 160,
    typicalCostPerAcre: 38000,
    seedKgPerAcre: '100–150 g/acre (nursery)',
    intercrop: 'African marigold rows (1 row per 14 rows) naturally trap fruit borer moths!',
    rotationWarn: 'Never plant tomato after potato, brinjal, or chilli (same Solanaceae family diseases).',
    organic: 'Mulching sheet/straw reduces weeds & water by 40%; staking keeps fruit off wet mud; yellow sticky traps + neem.',
    spraySafety: 'STRICT PHI check — consumers eat tomatoes raw! Never pick fruit right after spraying.',
    calendar: [
      { day: 'Day 1', title: 'Protected Nursery', detail: 'Use insect-proof net over nursery to block leaf-curl virus whiteflies.' },
      { day: 'Day 25', title: 'Transplant + Stake Prep', detail: 'Keep lines ventilated; add compost before transplanting.' },
      { day: 'Day 45', title: 'Staking & Pruning', detail: 'Tie vines cleanly; remove lower mud-touching leaves.' },
      { day: 'Day 65+', title: 'Fruit Picking Begins', detail: 'Pick firm breaker-stage fruits for distant Mandi transport.' },
      { day: 'Day 100–120', title: 'Post-Harvest Hygiene', detail: 'Compost/remove old diseased vines cleanly before next crop.' }
    ]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane (गन्ना)',
    seasons: ['kharif', 'rabi'],
    soils: ['loamy', 'clay', 'black', 'alluvial'],
    water: 'high',
    durationDays: 330,
    yieldQPerAcre: 350,
    typicalCostPerAcre: 42000,
    seedKgPerAcre: '20–25 qtl setts/acre',
    intercrop: 'Pair early months with Potato, Mustard, Onion, or Moong (bonus income while cane is young!).',
    rotationWarn: '12-month heavy feeder — avoid >2 ratoon crops without soil testing and green manuring.',
    organic: 'Trash mulching (never burn dry cane leaves!), drip irrigation (PMKSY subsidy eligible!), bio-compost pressmud.',
    spraySafety: 'Long-term contract check: confirm state SAP/FRP payment timeline with sugar mill before planting.',
    calendar: [
      { day: 'Day 1', title: 'Clean 2–3 Bud Setts', detail: 'Treat seed setts; wide-row trench planting (4–5 ft) suits machines & intercrops.' },
      { day: 'Day 30–45', title: 'Intercrop Care & Trash Mulch', detail: 'Keep moisture locked with straw mulch.' },
      { day: 'Day 110', title: 'Earthing Up & Tying', detail: 'Tie tall stalks together before monsoon winds lodge them.' },
      { day: 'Day 210', title: 'Water & Borer Watch', detail: 'Check stalk joints for cracking or borer holes.' },
      { day: 'Day 315–360', title: 'Mill Slip & Harvest', detail: 'Coordinate weighment slip / FRP payment date before cutting.' }
    ]
  }
];

window.KS.ALLIED_INCOME = [
  { icon: '🥛', title: 'Dairy (1–2 Buffaloes/Cows)', startup: '₹40,000–₹85,000', desc: 'Daily cashflow protects families when crops fail. Eligible for KCC Animal Husbandry limit & state dairy cooperative rates.' },
  { icon: '🐝', title: 'Beekeeping (Apiculture)', startup: '₹15,000–₹30,000', desc: 'Mustard & sunflower farms get +15–20% extra pollination yield PLUS honey income. Check National Bee Board training.' },
  { icon: '🍄', title: 'Mushroom Farming (Oyster/Button)', startup: '₹8,000–₹25,000', desc: 'Turns waste wheat/paddy straw into income inside a shaded room — ideal for landless or small farmers & women SHGs.' },
  { icon: '🪱', title: 'Vermicompost Unit', startup: '₹5,000–₹15,000', desc: 'Cuts fertilizer bills by converting dung & farm waste into rich compost (sell surplus to nearby nurseries/gardens).' },
  { icon: '🥬', title: 'Kitchen Garden (Poshan Vatika)', startup: '₹500–₹1,500', desc: 'Saves ₹2,000–₹4,000/month on family vegetable bills and guarantees safe, chemical-free food at home.' },
  { icon: '🐔', title: 'Backyard Poultry / Fisheries', startup: '₹10,000–₹45,000', desc: 'Pond bunds + backyard poultry recycle waste into protein & cash. Eligible under KCC Fisheries / Matsya Sampada schemes.' }
];

window.KS.GERMINATION_TEST = [
  'Count exactly 100 seeds randomly from your sealed seed packet (do NOT hand-pick only the biggest ones).',
  'Lay them neatly on a clean wet cotton cloth or damp newspaper; roll gently and keep warm in shade.',
  'Sprinkle clean water daily so the cloth stays moist (not dripping wet) for 5–7 days.',
  'Unroll and count strong healthy sprouts (ignore weak/moldy ones).',
  'Result: 85–100 = 🟢 Great seed! | 70–84 = 🟡 Sow 15% extra seed rate. | Below 70 = 🔴 Do NOT waste season — complain with bill & packet!'
];

window.KS.PGS_ORGANIC_STEPS = [
  'Form or join a local PGS-India group (minimum 5 neighboring farmers committed to organic norms).',
  'Stop synthetic urea, DAP & banned chemical sprays on the chosen plot and maintain green-manure/compost inputs.',
  'Create clean buffer strips / bund borders so neighboring farm spray drift does not contaminate your crop.',
  'Maintain a simple Conversion Logbook (sowing date, bio-inputs, compost quantity, harvest weight).',
  'Complete annual peer inspection inside your local group and submit records via pgsindia-ncof.gov.in.'
];
