/* KisanSaathi Phase 2 — Persistent State Store (localStorage) — ZERO personal bank/Aadhaar storage! */
window.KS = window.KS || {};

(function () {
  const STORAGE_KEY = 'kisansaathi_prefs_v1';
  const DEFAULT_PREFS = {
    lang: 'hi',
    stateId: 'UP',
    districtId: 'lucknow',
    viewMode: 'simple',
    autoSpeak: false,
    fastMode: false,
    visitedWelcome: false,
    lastCrop: 'wheat',
    landAcres: 2,
    lastSeasonCrop: 'paddy',
    activeDayStage: 2
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      return { ...DEFAULT_PREFS, ...JSON.parse(raw), visitedWelcome: false };
    } catch (_) {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs(prefs) {
    try {
      const toStore = { ...prefs };
      delete toStore.visitedWelcome; // Always show Welcome screen on every fresh visit/reload
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch (_) {}
  }

  window.KS.Store = {
    prefs: loadPrefs(),
    route: { view: 'home', subtab: null, cropId: null, query: null },
    history: [],
    weather: null,
    listeners: new Set(),

    subscribe(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    },

    emit() {
      this.listeners.forEach((fn) => fn(this));
    },

    updatePrefs(patch) {
      if (patch.stateId && !patch.districtId && window.KS.getDistrictsForState) {
        const list = window.KS.getDistrictsForState(patch.stateId);
        patch = { ...patch, districtId: list[0]?.id || 'hq' };
      }
      this.prefs = { ...this.prefs, ...patch };
      savePrefs(this.prefs);
      document.body.classList.toggle('fast-mode', Boolean(this.prefs.fastMode));
      this.emit();
    },

    navigate(view, opts = {}) {
      if (this.route.view !== view || opts.subtab !== undefined) {
        if (!opts.replace && !opts.skipHistory) {
          this.history.push({ ...this.route });
          if (this.history.length > 20) this.history.shift();
        }
      }
      this.route = {
        view,
        subtab: opts.subtab || null,
        cropId: opts.cropId || this.prefs.lastCrop,
        query: opts.query || null
      };
      if (opts.cropId) {
        this.prefs.lastCrop = opts.cropId;
        savePrefs(this.prefs);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.emit();
    },

    goBack() {
      if (this.history.length > 0) {
        this.route = this.history.pop();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        this.emit();
        return true;
      }
      if (this.route.view !== 'home') {
        this.navigate('home', { skipHistory: true });
        return true;
      }
      return false;
    }
  };
})();
