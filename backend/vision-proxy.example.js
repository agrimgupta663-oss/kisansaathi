/**
 * KisanSaathi Phase 2 — Ready-to-Deploy Secure Serverless Proxy (Cloudflare Worker / Edge Runtime)
 *
 * WHY THIS EXISTS:
 * NEVER put your Gemini API key directly in frontend JavaScript — anyone can steal it from View Source!
 * Deploy this tiny Worker (free tier) with GEMINI_API_KEY stored as an encrypted environment secret,
 * then set `window.KS_VISION_PROXY_URL = "https://your-worker.workers.dev/analyze";` in index.html.
 */

const ALLOWED_ORIGINS = [
  'https://your-kisansaathi-domain.com',
  'http://localhost:5173',
  'http://127.0.0.1:8080'
];

const MAX_BASE64_BYTES = 1_500_000; // ~1.1 MB image cap

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const corsOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
    const corsHeaders = {
      'Access-Control-Allow-Origin': corsOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Use POST' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Server missing GEMINI_API_KEY secret' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    try {
      const body = await request.json();
      const { mode = 'plant', question = '', part = '', sign = '', imageDataUrl = '' } = body;

      if (!imageDataUrl.startsWith('data:image/') || imageDataUrl.length > MAX_BASE64_BYTES) {
        return new Response(JSON.stringify({ error: 'Invalid or oversized image (max ~1MB).' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const [meta, base64Data] = imageDataUrl.split(',');
      const mimeType = meta.match(/data:(image\/[a-zA-Z0-9+.-]+);base64/)?.[1] || 'image/jpeg';

      const systemPrompt = [
        'You are KisanSaathi, a careful Indian agricultural safety assistant.',
        'NEVER store or repeat personal Aadhaar, bank numbers, or OTPs.',
        'If unsure or blurry, set confidence < 70 and advise calling Kisan Call Centre 1800-180-1551 / local KVK before spraying.',
        'Respond ONLY with strict JSON matching:',
        '{"confidence":0-100,"status":"safe"|"caution"|"danger","title":"...","summary":"...","steps":["..."],"organic":"...","caution":"..."}'
      ].join('\n');

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [{
              parts: [
                { text: `Mode: ${mode}. Part: ${part}. Symptom: ${sign}. Farmer question: ${question}` },
                { inline_data: { mime_type: mimeType, data: base64Data } }
              ]
            }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
          })
        }
      );

      if (!geminiRes.ok) {
        return new Response(JSON.stringify({ error: 'Upstream AI error', status: geminiRes.status }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const data = await geminiRes.json();
      const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawJson);

      return new Response(JSON.stringify(parsed), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Bad request', detail: String(err.message || err) }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
};
