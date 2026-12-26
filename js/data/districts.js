/* KisanSaathi — Key Agricultural Districts per State (for accurate Open-Meteo 7-day weather!)
 * Smaller states/UTs cleanly fall back to the state HQ lat/lon in states.js.
 */
window.KS = window.KS || {};

window.KS.DISTRICTS = {
  UP: [
    { id: 'lucknow', name: 'Lucknow', lat: 26.85, lon: 80.95 },
    { id: 'varanasi', name: 'Varanasi', lat: 25.32, lon: 82.97 },
    { id: 'meerut', name: 'Meerut (West UP)', lat: 28.98, lon: 77.71 },
    { id: 'agra', name: 'Agra', lat: 27.18, lon: 78.01 },
    { id: 'kanpur', name: 'Kanpur Nagar', lat: 26.45, lon: 80.33 },
    { id: 'gorakhpur', name: 'Gorakhpur', lat: 26.76, lon: 83.37 },
    { id: 'prayagraj', name: 'Prayagraj', lat: 25.44, lon: 81.85 }
  ],
  MH: [
    { id: 'pune', name: 'Pune', lat: 18.52, lon: 73.86 },
    { id: 'nashik', name: 'Nashik (Onion Belt)', lat: 19.99, lon: 73.79 },
    { id: 'nagpur', name: 'Nagpur (Vidarbha)', lat: 21.15, lon: 79.09 },
    { id: 'csn', name: 'Chhatrapati Sambhajinagar', lat: 19.88, lon: 75.34 },
    { id: 'kolhapur', name: 'Kolhapur', lat: 16.70, lon: 74.24 },
    { id: 'amravati', name: 'Amravati', lat: 20.93, lon: 77.75 }
  ],
  PB: [
    { id: 'ludhiana', name: 'Ludhiana', lat: 30.90, lon: 75.86 },
    { id: 'amritsar', name: 'Amritsar', lat: 31.63, lon: 74.87 },
    { id: 'patiala', name: 'Patiala', lat: 30.34, lon: 76.39 },
    { id: 'bathinda', name: 'Bathinda', lat: 30.21, lon: 74.95 },
    { id: 'jalandhar', name: 'Jalandhar', lat: 31.33, lon: 75.58 }
  ],
  HR: [
    { id: 'karnal', name: 'Karnal', lat: 29.69, lon: 76.98 },
    { id: 'hisar', name: 'Hisar', lat: 29.15, lon: 75.72 },
    { id: 'rohtak', name: 'Rohtak', lat: 28.90, lon: 76.61 },
    { id: 'sirsa', name: 'Sirsa', lat: 29.53, lon: 75.03 }
  ],
  MP: [
    { id: 'bhopal', name: 'Bhopal', lat: 23.26, lon: 77.41 },
    { id: 'indore', name: 'Indore (Malwa)', lat: 22.72, lon: 75.86 },
    { id: 'ujjain', name: 'Ujjain', lat: 23.18, lon: 75.78 },
    { id: 'jabalpur', name: 'Jabalpur', lat: 23.18, lon: 79.99 },
    { id: 'gwalior', name: 'Gwalior', lat: 26.22, lon: 78.18 }
  ],
  RJ: [
    { id: 'jaipur', name: 'Jaipur', lat: 26.91, lon: 75.79 },
    { id: 'jodhpur', name: 'Jodhpur', lat: 26.24, lon: 73.02 },
    { id: 'kota', name: 'Kota (Hadoti)', lat: 25.21, lon: 75.86 },
    { id: 'ganganagar', name: 'Sri Ganganagar', lat: 29.91, lon: 73.88 },
    { id: 'bikaner', name: 'Bikaner', lat: 28.02, lon: 73.31 }
  ],
  BR: [
    { id: 'patna', name: 'Patna', lat: 25.59, lon: 85.14 },
    { id: 'muzaffarpur', name: 'Muzaffarpur', lat: 26.12, lon: 85.39 },
    { id: 'purnia', name: 'Purnia (Maize Belt)', lat: 25.78, lon: 87.48 },
    { id: 'gaya', name: 'Gaya', lat: 24.80, lon: 85.00 },
    { id: 'darbhanga', name: 'Darbhanga', lat: 26.15, lon: 85.89 }
  ],
  GJ: [
    { id: 'ahmedabad', name: 'Ahmedabad', lat: 23.02, lon: 72.57 },
    { id: 'rajkot', name: 'Rajkot (Saurashtra)', lat: 22.30, lon: 70.80 },
    { id: 'anand', name: 'Anand', lat: 22.56, lon: 72.93 },
    { id: 'junagadh', name: 'Junagadh (Groundnut)', lat: 21.52, lon: 70.46 },
    { id: 'surat', name: 'Surat', lat: 21.17, lon: 72.83 }
  ],
  KA: [
    { id: 'bengaluru', name: 'Bengaluru Rural', lat: 13.08, lon: 77.59 },
    { id: 'mysuru', name: 'Mysuru', lat: 12.30, lon: 76.64 },
    { id: 'dharwad', name: 'Dharwad / Hubballi', lat: 15.46, lon: 75.01 },
    { id: 'belagavi', name: 'Belagavi', lat: 15.85, lon: 74.50 },
    { id: 'kalaburagi', name: 'Kalaburagi (Tur Belt)', lat: 17.33, lon: 76.83 }
  ],
  TN: [
    { id: 'thanjavur', name: 'Thanjavur (Delta)', lat: 10.79, lon: 79.14 },
    { id: 'coimbatore', name: 'Coimbatore', lat: 11.02, lon: 76.96 },
    { id: 'madurai', name: 'Madurai', lat: 9.93, lon: 78.12 },
    { id: 'erode', name: 'Erode', lat: 11.34, lon: 77.72 },
    { id: 'chennai', name: 'Chennai / Tiruvallur', lat: 13.08, lon: 80.27 }
  ],
  AP: [
    { id: 'guntur', name: 'Guntur', lat: 16.31, lon: 80.44 },
    { id: 'vijayawada', name: 'Vijayawada (NTR)', lat: 16.51, lon: 80.64 },
    { id: 'kurnool', name: 'Kurnool', lat: 15.83, lon: 78.04 },
    { id: 'anantapur', name: 'Anantapur', lat: 14.68, lon: 77.60 }
  ],
  TS: [
    { id: 'warangal', name: 'Warangal', lat: 17.97, lon: 79.59 },
    { id: 'nizamabad', name: 'Nizamabad', lat: 18.67, lon: 78.09 },
    { id: 'karimnagar', name: 'Karimnagar', lat: 18.44, lon: 79.13 },
    { id: 'hyderabad', name: 'Hyderabad / Rangareddy', lat: 17.39, lon: 78.49 }
  ],
  WB: [
    { id: 'bardhaman', name: 'Purba Bardhaman', lat: 23.23, lon: 87.86 },
    { id: 'nadia', name: 'Nadia', lat: 23.47, lon: 88.56 },
    { id: 'hooghly', name: 'Hooghly', lat: 22.90, lon: 88.39 },
    { id: 'siliguri', name: 'Siliguri / Jalpaiguri', lat: 26.73, lon: 88.40 }
  ],
  OD: [
    { id: 'cuttack', name: 'Cuttack', lat: 20.46, lon: 85.88 },
    { id: 'sambalpur', name: 'Sambalpur', lat: 21.47, lon: 83.97 },
    { id: 'bhubaneswar', name: 'Khordha / Bhubaneswar', lat: 20.30, lon: 85.82 }
  ],
  AS: [
    { id: 'guwahati', name: 'Kamrup (Guwahati)', lat: 26.14, lon: 91.74 },
    { id: 'nagaon', name: 'Nagaon', lat: 26.35, lon: 92.69 },
    { id: 'dibrugarh', name: 'Dibrugarh', lat: 27.47, lon: 94.91 }
  ]
};

window.KS.getDistrictsForState = function (stateId) {
  const list = window.KS.DISTRICTS[stateId];
  if (list && list.length > 0) return list;
  const st = window.KS.getStateById(stateId);
  return [{ id: 'hq', name: st.name + ' (Main HQ)', lat: st.lat, lon: st.lon }];
};

window.KS.getDistrict = function (stateId, districtId) {
  const list = window.KS.getDistrictsForState(stateId);
  return list.find((d) => d.id === districtId) || list[0];
};
