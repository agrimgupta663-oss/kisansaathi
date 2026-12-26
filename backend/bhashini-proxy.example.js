/**
 * KisanSaathi Phase 3 — Bhashini ULCA Regional Voice Proxy Template (Optional)
 * Supports ASR (speech-to-text), NMT (translation) & TTS (text-to-speech) for 22 Indian languages.
 * Register free developer credentials at https://bhashini.gov.in/ulca and store them as Worker secrets:
 *   BHASHINI_USER_ID, BHASHINI_API_KEY, BHASHINI_PIPELINE_ID
 */
export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Use POST' }), { status: 405, headers: cors });
    if (!env.BHASHINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Missing BHASHINI_API_KEY secret' }), { status: 500, headers: cors });
    }

    try {
      const { task = 'nmt', text = '', sourceLang = 'en', targetLang = 'hi' } = await request.json();
      const payload = {
        pipelineTasks: [{
          taskType: task === 'nmt' ? 'translation' : task,
          config: { language: { sourceLanguage: sourceLang, targetLanguage: targetLang } }
        }],
        inputData: { input: [{ source: text }] }
      };

      const res = await fetch('https://dhruva-api.bhashini.gov.in/services/inference/pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: env.BHASHINI_API_KEY },
        body: JSON.stringify(payload)
      });
      if (!res.ok) return new Response(JSON.stringify({ error: 'Bhashini upstream error' }), { status: 502, headers: cors });
      const data = await res.json();
      const translatedText = data?.pipelineResponse?.[0]?.output?.[0]?.target || text;
      return new Response(JSON.stringify({ translatedText }), { status: 200, headers: cors });
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err.message || err) }), { status: 400, headers: cors });
    }
  }
};
