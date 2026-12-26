/* KisanSaathi Phase 2 — Live 7-Day Weather & Spray-Window Forecast (Open-Meteo, NO API key!)
 * Uses selected district coordinates when available, falling back gracefully offline.
 */
window.KS = window.KS || {};

window.KS.Weather = {
  cache: {},

  /** Pure helper classifying one forecast day's spray window (easy to unit-test!) */
  classifyDay({ rainProb = 0, maxTemp = 28, windMax = 10 }) {
    const rain = Number(rainProb) || 0;
    const temp = Number(maxTemp) || 28;
    const wind = Number(windMax) || 10;
    if (rain >= 65 || temp >= 41 || wind >= 28) {
      return {
        status: 'danger',
        label: rain >= 65 ? 'No Spray (Rain)' : temp >= 41 ? 'No Spray (Heat)' : 'No Spray (Wind)',
        emoji: rain >= 65 ? '⛈️' : temp >= 41 ? '🥵' : '💨'
      };
    }
    if (rain >= 35 || temp >= 37 || wind >= 20) {
      return { status: 'caution', label: 'Check Evening', emoji: '🌦️' };
    }
    return { status: 'safe', label: 'Good Spray Day', emoji: temp >= 30 ? '☀️' : '🌤️' };
  },

  async fetchForLocation(state, district) {
    if (!state) return null;
    const loc = district || { id: 'hq', name: state.name, lat: state.lat, lon: state.lon };
    const key = `${state.id}:${loc.id}`;
    if (this.cache[key] && Date.now() - this.cache[key].ts < 15 * 60 * 1000) {
      return this.cache[key].data;
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min,wind_speed_10m_max&forecast_days=7&timezone=Asia%2FKolkata`;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5500);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();

      const temp = Math.round(json.current?.temperature_2m ?? 28);
      const wind = Math.round(json.current?.wind_speed_10m ?? 8);
      const humidity = Math.round(json.current?.relative_humidity_2m ?? 50);
      const dates = json.daily?.time || [];
      const rains = json.daily?.precipitation_probability_max || [];
      const maxTs = json.daily?.temperature_2m_max || [];
      const minTs = json.daily?.temperature_2m_min || [];
      const winds = json.daily?.wind_speed_10m_max || [];

      const daily = dates.slice(0, 7).map((dateStr, i) => {
        const rainProb = Math.round(rains[i] ?? 0);
        const maxTemp = Math.round(maxTs[i] ?? temp);
        const minTemp = Math.round(minTs[i] ?? temp - 8);
        const windMax = Math.round(winds[i] ?? wind);
        const cls = this.classifyDay({ rainProb, maxTemp, windMax });
        const dObj = new Date(dateStr + 'T00:00:00');
        const dayLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : dObj.toLocaleDateString('en-IN', { weekday: 'short' });
        return { dateStr, dayLabel, rainProb, maxTemp, minTemp, windMax, ...cls };
      });

      const rainToday = daily[0]?.rainProb ?? 0;
      const rainTomorrow = daily[1]?.rainProb ?? 0;
      const maxRainNext3 = Math.max(...daily.slice(0, 3).map((d) => d.rainProb), 0);

      let status = 'safe';
      let emoji = '☀️';
      let adviceEn = `Clear spray window in ${loc.name} today. Prefer calm early morning or evening to protect bees.`;
      let adviceHi = `${loc.name} में आज छिड़काव और खेत के काम के लिए अच्छा मौसम है। सुबह या शाम छिड़काव करें।`;

      if (rainToday >= 65 || temp >= 41 || wind >= 28) {
        status = 'danger';
        emoji = rainToday >= 65 ? '⛈️' : '🥵';
        adviceEn = rainToday >= 65 ? 'High rain chance today — DO NOT spray (money will wash off).' : 'Extreme heat/wind — avoid spraying or hard afternoon labor.';
        adviceHi = rainToday >= 65 ? 'आज तेज़ बारिश की संभावना है — छिड़काव बिल्कुल न करें।' : 'तेज़ गर्मी या हवा है — छिड़काव और दोपहर में भारी काम टालें।';
      } else if (rainTomorrow >= 50 || maxRainNext3 >= 55) {
        status = 'caution';
        emoji = '🌦️';
        adviceEn = `Rain chance (${maxRainNext3}%) in next 2–3 days — check 7-day forecast before spraying.`;
        adviceHi = `अगले 2–3 दिन में बारिश की संभावना (${maxRainNext3}%) — छिड़काव से पहले 7-दिन का मौसम देखें।`;
      }

      const data = { live: true, locationName: loc.name, temp, wind, humidity, rainToday, rainTomorrow, maxRainNext3, status, emoji, adviceEn, adviceHi, daily };
      this.cache[key] = { ts: Date.now(), data };
      return data;
    } catch (_) {
      return {
        live: false,
        locationName: loc.name,
        temp: null, wind: null, humidity: null, rainToday: null,
        status: 'offline',
        emoji: '🌤️',
        daily: [],
        adviceEn: 'Offline mode — check local sky & wind before spraying. Best window: calm morning or evening.',
        adviceHi: 'ऑफलाइन मोड — छिड़काव से पहले स्थानीय हवा और बादल देख लें। सबसे सही समय: शांत सुबह या शाम।'
      };
    }
  },

  fetchForState(state) {
    const dist = state && window.KS.getDistrict ? window.KS.getDistrict(state.id) : null;
    return this.fetchForLocation(state, dist);
  }
};
