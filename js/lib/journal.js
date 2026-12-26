/* KisanSaathi Phase 2 — Multi-Plot Farm Journal & Calendar Reminders
 * Uses IndexedDB (with graceful localStorage fallback for restricted file:// sessions).
 * ZERO personal bank/Aadhaar credentials stored — only plot names, crops, tasks & cost notes!
 */
window.KS = window.KS || {};

window.KS.JournalCalc = {
  /** Parse day offset from calendar strings like "Day 1", "Day 21", "Day 75–90" */
  parseDayNumber(dayStr) {
    const m = String(dayStr || '').match(/\d+/);
    return m ? Number(m[0]) : 1;
  },

  /** Days elapsed since sowing date (ISO YYYY-MM-DD), clamped >= 1 */
  getDaysSinceSowing(sowingDateStr, nowDate = new Date()) {
    if (!sowingDateStr) return 1;
    const sown = new Date(sowingDateStr + 'T00:00:00');
    const now = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
    const diff = Math.floor((now - sown) / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, diff);
  },

  /** Compute completed, overdue, due-soon (next 7 days), and upcoming reminders for one plot */
  getPlotReminders(plot, crop, nowDate = new Date()) {
    if (!plot || !crop || !Array.isArray(crop.calendar)) {
      return { cropDay: 1, overdue: [], dueSoon: [], upcoming: [], doneCount: 0, totalCount: 0 };
    }
    const cropDay = this.getDaysSinceSowing(plot.sowingDate, nowDate);
    const doneSet = new Set(plot.doneSteps || []);
    const overdue = [];
    const dueSoon = [];
    const upcoming = [];

    crop.calendar.forEach((step, idx) => {
      const targetDay = this.parseDayNumber(step.day);
      const item = { idx, targetDay, delta: targetDay - cropDay, done: doneSet.has(idx), ...step };
      if (item.done) return;
      if (cropDay > targetDay + 3) overdue.push(item);
      else if (targetDay - cropDay <= 7) dueSoon.push(item);
      else upcoming.push(item);
    });

    return {
      cropDay,
      progressPct: Math.min(100, Math.round((cropDay / (crop.durationDays || 120)) * 100)),
      overdue,
      dueSoon,
      upcoming,
      doneCount: doneSet.size,
      totalCount: crop.calendar.length
    };
  },

  /** Totals actual logged expenses & income across a plot's entries */
  summarizePlotMoney(plot) {
    const entries = Array.isArray(plot?.entries) ? plot.entries : [];
    let expense = 0;
    let income = 0;
    entries.forEach((e) => {
      const amt = Math.max(0, Number(e.amount) || 0);
      if (e.type === 'income') income += amt;
      else expense += amt;
    });
    return {
      expense: Math.round(expense),
      income: Math.round(income),
      net: Math.round(income - expense),
      count: entries.length
    };
  }
};

(function () {
  const DB_NAME = 'kisansaathi_journal_db';
  const STORE_NAME = 'plots';
  const FALLBACK_KEY = 'kisansaathi_journal_fallback_v1';

  function openDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined' || location.protocol === 'file:') {
        return reject(new Error('use_local_fallback'));
      }
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) { settled = true; reject(new Error('idb_timeout')); }
      }, 1200);
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => { if (!settled) { settled = true; clearTimeout(timer); resolve(req.result); } };
        req.onerror = () => { if (!settled) { settled = true; clearTimeout(timer); reject(req.error || new Error('idb_error')); } };
      } catch (err) {
        if (!settled) { settled = true; clearTimeout(timer); reject(err); }
      }
    });
  }

  function loadFallback() {
    try { return JSON.parse(localStorage.getItem(FALLBACK_KEY) || '[]'); }
    catch (_) { return []; }
  }

  function saveFallback(list) {
    try { localStorage.setItem(FALLBACK_KEY, JSON.stringify(list)); } catch (_) {}
  }

  window.KS.Journal = {
    plots: [],
    backend: 'memory',

    async init() {
      try {
        const db = await openDb();
        this.backend = 'indexeddb';
        this.plots = await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
      } catch (_) {
        this.backend = 'localStorage';
        this.plots = loadFallback();
      }
      return this.plots;
    },

    async savePlot(plot) {
      const idx = this.plots.findIndex((p) => p.id === plot.id);
      if (idx >= 0) this.plots[idx] = plot;
      else this.plots.push(plot);

      if (this.backend === 'indexeddb') {
        try {
          const db = await openDb();
          await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(plot);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
          });
          return plot;
        } catch (_) {
          this.backend = 'localStorage';
        }
      }
      saveFallback(this.plots);
      return plot;
    },

    async deletePlot(id) {
      this.plots = this.plots.filter((p) => p.id !== id);
      if (this.backend === 'indexeddb') {
        try {
          const db = await openDb();
          await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).delete(id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
          });
          return;
        } catch (_) {
          this.backend = 'localStorage';
        }
      }
      saveFallback(this.plots);
    },

    getAllAlerts() {
      let overdue = 0;
      let dueSoon = 0;
      this.plots.forEach((p) => {
        const crop = window.KS.CROPS.find((c) => c.id === p.cropId);
        const r = window.KS.JournalCalc.getPlotReminders(p, crop);
        overdue += r.overdue.length;
        dueSoon += r.dueSoon.length;
      });
      return { overdue, dueSoon, totalPlots: this.plots.length };
    }
  };
})();
