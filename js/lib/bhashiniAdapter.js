/* KisanSaathi Phase 3 — Bhashini ULCA Regional Voice Adapter Hook
 * Supports Government of India's Bhashini pipeline (ASR + Translation + TTS) via secure proxy.
 * Falls back cleanly to browser Web Speech API when window.KS_BHASHINI_PROXY_URL is not configured.
 */
window.KS = window.KS || {};

window.KS.Bhashini = {
  isConfigured() {
    return Boolean(window.KS_BHASHINI_PROXY_URL);
  },

  getProviderLabel() {
    return this.isConfigured()
      ? 'Bhashini Indic Voice Proxy Active'
      : 'Browser Web Speech (Bhashini Proxy Ready)';
  },

  async translateIfNeeded({ text, sourceLang = 'en', targetLang = 'hi' }) {
    if (!this.isConfigured() || sourceLang === targetLang) {
      return { ok: false, text, fallback: true };
    }
    try {
      const res = await fetch(window.KS_BHASHINI_PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: 'nmt', text, sourceLang, targetLang })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      return { ok: true, text: data.translatedText || text, fallback: false };
    } catch (_) {
      return { ok: false, text, fallback: true };
    }
  }
};
