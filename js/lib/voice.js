/* KisanSaathi — Web Speech API STT + TTS Engine with Graceful Fallback */
window.KS = window.KS || {};

(function () {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let activeRecognition = null;
  let lastSpoken = '';

  window.KS.Voice = {
    isSupported: Boolean(SpeechRec),
    hasTTS: typeof window.speechSynthesis !== 'undefined',
    listening: false,
    speaking: false,
    onStateChange: null,

    notify() {
      if (typeof this.onStateChange === 'function') {
        this.onStateChange({ listening: this.listening, speaking: this.speaking });
      }
    },

    speak(text, langCode) {
      if (!text) return;
      lastSpoken = text;
      if (!this.hasTTS) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        const locale = window.KS.getSpeechLocale(langCode || window.KS.Store.prefs.lang);
        utter.lang = locale;
        utter.rate = 0.94;
        utter.pitch = 1.0;

        // Prefer matching Indian-language voice if installed
        const voices = window.speechSynthesis.getVoices() || [];
        const match =
          voices.find((v) => v.lang && v.lang.toLowerCase() === locale.toLowerCase()) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(locale.split('-')[0].toLowerCase())) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().includes('in'));
        if (match) utter.voice = match;

        utter.onstart = () => { this.speaking = true; this.notify(); };
        utter.onend = () => { this.speaking = false; this.notify(); };
        utter.onerror = () => { this.speaking = false; this.notify(); };
        window.speechSynthesis.speak(utter);
      } catch (_) {
        this.speaking = false;
        this.notify();
      }
    },

    replay(langCode) {
      if (lastSpoken) this.speak(lastSpoken, langCode);
    },

    stopSpeaking() {
      if (!this.hasTTS) return;
      try { window.speechSynthesis.cancel(); } catch (_) {}
      this.speaking = false;
      this.notify();
    },

    startListening({ langCode, onResult, onError }) {
      if (!SpeechRec) {
        if (onError) onError('unsupported');
        return;
      }
      this.stopListening();
      this.stopSpeaking();

      const rec = new SpeechRec();
      activeRecognition = rec;
      rec.lang = window.KS.getSpeechLocale(langCode || window.KS.Store.prefs.lang);
      rec.interimResults = false;
      rec.maxAlternatives = 2;

      rec.onstart = () => {
        this.listening = true;
        this.notify();
      };
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        this.listening = false;
        this.notify();
        if (onResult) onResult(transcript);
      };
      rec.onerror = (ev) => {
        this.listening = false;
        this.notify();
        if (onError) onError(ev.error || 'error');
      };
      rec.onend = () => {
        this.listening = false;
        this.notify();
      };

      try {
        rec.start();
      } catch (_) {
        this.listening = false;
        this.notify();
        if (onError) onError('start_failed');
      }
    },

    stopListening() {
      if (activeRecognition) {
        try { activeRecognition.stop(); } catch (_) {}
        activeRecognition = null;
      }
      this.listening = false;
      this.notify();
    }
  };
})();
