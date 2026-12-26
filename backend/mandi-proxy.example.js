/**
 * KisanSaathi Phase 3 — Live Mandi API Proxy Template (data.gov.in / Agmarknet)
 * Deploy on Cloudflare Workers / Vercel Functions with `DATA_GOV_IN_API_KEY` secret!
 * Then set `window.KS_MANDI_PROXY_URL = "https://your-worker.workers.dev/mandi";` in index.html.
 *
 * Official Agmarknet Dataset Portal: https://data.gov.in (search: Current Daily Price of Various Commodities)
 */
const AGMARKNET_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=1800'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (!env.DATA_GOV_IN_API_KEY) {
      return new Response(JSON.stringify({ error: 'Missing DATA_GOV_IN_API_KEY secret' }), { status: 500, headers: cors });
    }

    const url = new URL(request.url);
    const state = url.searchParams.get('state') || 'Uttar Pradesh';
    const crop = url.searchParams.get('crop') || 'Wheat';
    const apiUrl = `https://api.data.gov.in/resource/${AGMARKNET_RESOURCE_ID}?api-key=${env.DATA_GOV_IN_API_KEY}&format=json&limit=10&filters[state]=${encodeURIComponent(state)}&filters[commodity]=${encodeURIComponent(crop)}`;

    try {
      const res = await fetch(apiUrl);
      if (!res.ok) return new Response(JSON.stringify({ error: 'Upstream data.gov.in error' }), { status: 502, headers: cors });
      const json = await res.json();
      const mandis = (json.records || []).slice(0, 6).map((r) => ({
        name: `${r.market} (${r.district})`,
        distanceKm: 25,
        pricePerQtl: Number(r.modal_price) || 0,
        loadingPerQtl: 20,
        trend: 'stable',
        eNam: true
      }));
      return new Response(JSON.stringify({ updatedAt: json.updated_date || new Date().toISOString().slice(0, 10), mandis }), { status: 200, headers: cors });
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err.message || err) }), { status: 502, headers: cors });
    }
  }
};
