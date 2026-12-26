/* KisanSaathi Phase 3 — Nearby Services & Official Agricultural Resource Finder
 * Builds verified 1-tap Google Maps searches for ANY Indian state/district + links official portals.
 * Never fabricates street addresses or fake phone numbers!
 */
window.KS = window.KS || {};

window.KS.NEARBY_SERVICES = [
  { id: 'kvk', icon: '🎓', title: 'Nearest Krishi Vigyan Kendra (KVK)', query: 'Krishi Vigyan Kendra', desc: 'FREE soil testing, crop scientist advice, training & certified seed demos.', portal: { label: 'ICAR KVK Portal', url: 'https://kvk.icar.gov.in' } },
  { id: 'mandi', icon: '⚖️', title: 'APMC / eNAM Mandi Yard', query: 'APMC Mandi', desc: 'Transparent weighing & electronic auction. Ask for printed weighment slip.', portal: { label: 'eNAM Directory', url: 'https://enam.gov.in' } },
  { id: 'cold', icon: '❄️', title: 'Cold Storage / WDRA Warehouse', query: 'Cold Storage Warehouse agriculture', desc: 'Store onions, potatoes, grains & pulses safely instead of distress selling at harvest.', portal: { label: 'WDRA Warehouses', url: 'https://wdra.gov.in' } },
  { id: 'soil', icon: '🧪', title: 'Soil Testing Laboratory', query: 'Soil Testing Laboratory agriculture', desc: 'Get your Soil Health Card (NPK, pH, micronutrients) before buying urea/DAP.', portal: { label: 'Soil Health Portal', url: 'https://soilhealth.dac.gov.in' } },
  { id: 'bank', icon: '🏦', title: 'Public Bank / RRB (For KCC Loan)', query: 'State Bank of India OR Regional Rural Bank', desc: 'Apply for KCC (4% effective*) instead of 24–60% local moneylender interest.', portal: { label: 'NABARD Info', url: 'https://www.nabard.org' } },
  { id: 'csc', icon: '🖥️', title: 'CSC (Common Service Centre)', query: 'Common Service Centre CSC', desc: 'Assisted PM-KISAN eKYC, AgriStack Farmer ID, PMFBY insurance & Bhulekh printout.', portal: { label: 'CSC Locator', url: 'https://locator.csccloud.in' } },
  { id: 'chc', icon: '🚜', title: 'Custom Hiring Centre (Machinery Rent)', query: 'Agriculture Custom Hiring Centre tractor', desc: 'Rent Happy Seeder, rotavator, drip kit or harvester cheaply instead of buying.', portal: { label: 'Agri Machinery', url: 'https://agrimachinery.nic.in' } },
  { id: 'fpo', icon: '🤝', title: 'Local FPO / Cooperative (PACS)', query: 'Farmer Producer Organisation FPO OR PACS', desc: 'Pool inputs and harvest with nearby farmers for lower costs & higher selling price.', portal: { label: 'SFAC FPO Portal', url: 'https://sfacindia.com' } }
];

window.KS.buildNearbyMapUrl = function (serviceQuery, districtName, stateName) {
  const loc = [districtName, stateName, 'India'].filter(Boolean).join(', ');
  const q = `${serviceQuery} near ${loc}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};
