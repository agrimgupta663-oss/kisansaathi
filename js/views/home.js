/* KisanSaathi Phase 2 — Dual-Mode Home Screen (Simple 6-Tile ↔ Detailed Bento + Live Alerts) */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderWeatherStrip = function () {
  const { prefs, weather } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const st = window.KS.getStateById(prefs.stateId);
  const dist = window.KS.getDistrict ? window.KS.getDistrict(prefs.stateId, prefs.districtId) : { name: st.name };
  const isHi = prefs.lang === 'hi';

  const w = weather || {
    live: false, locationName: dist.name, emoji: '🌤️', status: 'offline', temp: null,
    adviceEn: 'Checking 7-day weather for ' + dist.name + '…',
    adviceHi: dist.name + ' का 7-दिन मौसम देख रहे हैं…'
  };

  let badgeClass = 'neutral';
  let badgeText = t('weatherOffline');
  if (w.status === 'safe') { badgeClass = 'safe'; badgeText = '🟢 ' + t('weatherSafe'); }
  else if (w.status === 'caution') { badgeClass = 'caution'; badgeText = '🟡 ' + t('weatherCaution'); }
  else if (w.status === 'danger') { badgeClass = 'danger'; badgeText = '🔴 ' + t('weatherDanger'); }

  const advice = isHi ? w.adviceHi : w.adviceEn;
  const speakText = `${w.locationName || dist.name}. ${badgeText}. ${advice}`;

  return `
    <div class="weather-strip anim-view" data-voice-id="weather">
      <div class="weather-left">
        <div class="weather-emoji" aria-hidden="true">${w.emoji}</div>
        <div class="weather-meta">
          <div class="weather-badges">
            <span class="status-badge ${badgeClass}">${badgeText}</span>
            <span class="source-tag">${w.locationName || dist.name}${w.live && w.temp !== null ? ` • ${w.temp}°C • 💧${w.rainToday}%` : ' • Offline'}</span>
          </div>
          <div class="weather-note">${advice}</div>
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button class="pill-btn" data-action="nav" data-view="crops" data-subtab="weather">📅 ${t('quickWeather')}</button>
        <button class="listen-btn" data-action="speak-text" data-text="${speakText.replace(/"/g, '&quot;')}">
          <span aria-hidden="true">🔊</span><span>${t('listen')}</span>
        </button>
      </div>
    </div>
  `;
};

window.KS.Views.renderHome = function () {
  const { prefs } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const st = window.KS.getStateById(prefs.stateId);
  const alerts = window.KS.Journal ? window.KS.Journal.getAllAlerts() : { overdue: 0, dueSoon: 0, totalPlots: 0 };

  const tiles = [
    { id: 'crops', img: 'assets/images/tile-crop.jpg', ...t('tiles.crops') },
    { id: 'scan', img: 'assets/images/tile-scan.jpg', ...t('tiles.scan') },
    { id: 'mandi', img: 'assets/images/tile-mandi.jpg', ...t('tiles.mandi') },
    { id: 'loans', img: 'assets/images/tile-loan.jpg', ...t('tiles.loans') },
    { id: 'schemes', img: 'assets/images/tile-schemes.jpg', ...t('tiles.schemes') },
    { id: 'legal', img: 'assets/images/tile-legal.jpg', ...t('tiles.legal') }
  ];

  const langMeta = window.KS.LANGUAGES.find((l) => l.code === prefs.lang);
  const fallbackPill = langMeta && !langMeta.full
    ? `<div class="info-banner"><span>ℹ️</span><span>${t('fallbackNotice')}</span></div>`
    : '';

  const reminderPill = alerts.overdue > 0 || alerts.dueSoon > 0
    ? `<div class="disclaimer-banner" style="justify-content:space-between; align-items:center; flex-wrap:wrap;">
         <span>⏰ <strong>Farm Reminders:</strong> ${alerts.overdue > 0 ? `${alerts.overdue} overdue` : ''}${alerts.overdue && alerts.dueSoon ? ' • ' : ''}${alerts.dueSoon > 0 ? `${alerts.dueSoon} due soon` : ''} across ${alerts.totalPlots} plot(s).</span>
         <button class="btn btn-amber" data-action="nav" data-view="crops" data-subtab="journal" style="min-height:36px; padding:0 14px; font-size:0.84rem;">Open Journal →</button>
       </div>`
    : '';

  if (prefs.viewMode === 'detailed') {
    return window.KS.Views.renderDetailedHome(st, tiles, fallbackPill + reminderPill, alerts);
  }

  return `
    <div class="anim-view">
      ${fallbackPill}
      ${reminderPill}
      ${window.KS.Views.renderWeatherStrip()}

      <div class="home-prompt-bar">
        <h1 class="home-prompt-title">${t('chooseNeed')}</h1>
        <span class="home-voice-hint">🎤 ${t('voiceHint')}</span>
      </div>

      <div class="tile-grid" id="home-tile-grid">
        ${tiles.map((tile) => `
          <div class="farmer-tile anim-tile" role="button" tabindex="0" data-action="nav" data-view="${tile.id}" data-tile-id="${tile.id}" aria-label="${tile.title}: ${tile.desc}">
            <button class="listen-btn icon-only tile-listen-abs" data-action="speak-text" data-text="${(tile.title + '. ' + tile.desc).replace(/"/g, '&quot;')}" aria-label="Listen ${tile.title}" title="${t('listen')}">
              <span aria-hidden="true">🔊</span>
            </button>
            <div class="tile-art"><img src="${tile.img}" alt="" loading="lazy" /></div>
            <h2 class="tile-label">${tile.title}</h2>
            <p class="tile-desc">${tile.desc}</p>
          </div>`).join('')}
      </div>

      <div class="quick-strip">
        <button class="quick-chip" data-action="nav" data-view="crops" data-subtab="journal">
          <span aria-hidden="true">📓</span><span>${t('quickJournal')}${alerts.totalPlots ? ` (${alerts.totalPlots})` : ''}</span>
        </button>
        <button class="quick-chip" data-action="nav" data-view="crops" data-subtab="weather">
          <span aria-hidden="true">🌦️</span><span>${t('quickWeather')}</span>
        </button>
        <button class="quick-chip" data-action="nav" data-view="crops" data-subtab="units">
          <span aria-hidden="true">📏</span><span>${t('quickUnits')}</span>
        </button>
        <a class="quick-chip sos" href="tel:18001801551">
          <span aria-hidden="true">🆘</span><span>${t('quickSOS')}</span>
        </a>
      </div>
    </div>
  `;
};

window.KS.Views.renderDetailedHome = function (st, tiles, bannersHtml, alerts) {
  const { prefs } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const crop = window.KS.CROPS.find((c) => c.id === prefs.lastCrop) || window.KS.CROPS[0];
  const landConv = window.KS.Calc.convertLand(prefs.landAcres || 2, 'acre', st);

  const ranked = window.KS.Calc.rankMandis(window.KS.SAMPLE_MANDIS[crop.id] || window.KS.SAMPLE_MANDIS.wheat, crop.yieldQPerAcre * (prefs.landAcres || 2));
  const best = ranked[0];
  const worst = ranked[ranked.length - 1];
  const diffPerQtl = best && worst ? best.calc.netPerQtl - worst.calc.netPerQtl : 0;

  const loanRes = window.KS.Calc.calcLoanSafety({
    totalCost: crop.typicalCostPerAcre * (prefs.landAcres || 2),
    expectedYieldQtl: crop.yieldQPerAcre * (prefs.landAcres || 2),
    expectedPricePerQtl: (window.KS.MSP_BENCHMARKS[crop.id]?.msp || 2585),
    loanAmount: Math.round(crop.typicalCostPerAcre * (prefs.landAcres || 2) * 0.6),
    months: 6
  });

  const journeyStages = [
    { day: 'Day 1', label: 'Prep & Seed Test' },
    { day: 'Day 21', label: 'Water & Basal' },
    { day: 'Day 45', label: 'Weed & Leaf Check' },
    { day: `Day ${crop.durationDays}`, label: 'Harvest & Sell' }
  ];

  const matchedSchemes = window.KS.SCHEMES.filter((s) => (prefs.landAcres || 2) <= s.maxAcres).length;

  return `
    <div class="anim-view">
      ${bannersHtml}
      <div class="bento-layout">
        <aside class="bento-sidebar" aria-label="Module Navigation">
          <button class="sidebar-nav-btn active" data-action="nav" data-view="home">🏠 ${t('home')}</button>
          <button class="sidebar-nav-btn" data-action="nav" data-view="crops" data-subtab="journal">📓 ${t('quickJournal')} ${alerts.totalPlots ? `(${alerts.totalPlots})` : ''}</button>
          <button class="sidebar-nav-btn" data-action="nav" data-view="crops" data-subtab="weather">🌦️ ${t('quickWeather')}</button>
          <button class="sidebar-nav-btn" data-action="nav" data-view="schemes" data-subtab="hubs">📍 Nearby Hubs</button>
          <button class="sidebar-nav-btn" data-action="nav" data-view="schemes" data-subtab="community">🎙️ Community</button>
          ${tiles.map((tile) => `<button class="sidebar-nav-btn" data-action="nav" data-view="${tile.id}">${tile.id === 'crops' ? '🌾' : tile.id === 'scan' ? '📷' : tile.id === 'mandi' ? '⚖️' : tile.id === 'loans' ? '🛡️' : tile.id === 'schemes' ? '📄' : '🏛️'} ${tile.title}</button>`).join('')}
          <button class="sidebar-nav-btn" data-action="nav" data-view="schemes" data-subtab="helplines">🆘 Helplines</button>
        </aside>

        <div class="bento-main">
          <div class="card" style="padding:16px 20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <div>
              <h1 style="margin:0; font-size:1.35rem; color:var(--brand-dark);">Welcome • ${crop.name}</h1>
              <div style="font-size:0.86rem; color:var(--ink-secondary);">📍 ${st.name} • <strong>${landConv.acre} Acres</strong> (~${landConv.local} ${st.unit}) • RoR: <strong>${st.ror}</strong></div>
            </div>
            <span class="source-tag">${st.unitLabel}</span>
          </div>

          <div class="journey-card">
            <div class="card-head" style="margin-bottom:4px;">
              <h2 class="card-title">Day-by-Day Crop Journey</h2>
              <button class="listen-btn" data-action="nav" data-view="crops" data-subtab="journal">My Farm Plots →</button>
            </div>
            <div class="journey-steps">
              ${journeyStages.map((s, idx) => `
                <div class="journey-step ${idx < prefs.activeDayStage ? 'done' : idx === prefs.activeDayStage ? 'active' : ''}" role="button" tabindex="0" data-action="set-stage" data-stage="${idx}">
                  <strong>${s.day} ${idx < prefs.activeDayStage ? '✓' : ''}</strong>
                  <span>${s.label}</span>
                </div>`).join('')}
            </div>
          </div>

          ${window.KS.Views.renderWeatherStrip()}

          <div class="bento-grid">
            <div class="bento-card" role="button" tabindex="0" data-action="nav" data-view="mandi" data-tile-id="mandi">
              <div class="bento-card-head"><h3>⚖️ Mandi Net Profit</h3><span class="status-badge neutral">Sample</span></div>
              <div style="font-size:0.86rem; color:var(--ink-secondary);">${best.name} beats lowest net option by <strong>+${window.KS.Calc.formatINR(diffPerQtl)}/qtl</strong> after transport.</div>
              <div class="bar-track"><div class="bar-fill best mandi-bar-fill" style="width:92%;"></div></div>
              <div class="bar-track"><div class="bar-fill warn mandi-bar-fill" style="width:74%;"></div></div>
              <div style="font-size:0.82rem; font-weight:700; color:var(--brand-dark);">Best Net: ${window.KS.Calc.formatINR(best.calc.netPerQtl)}/qtl</div>
            </div>

            <div class="bento-card" role="button" tabindex="0" data-action="nav" data-view="loans" data-tile-id="loans">
              <div class="bento-card-head"><h3>🛡️ Loan & Debt Safety</h3><span class="status-badge ${loanRes.risk}">${loanRes.risk.toUpperCase()}</span></div>
              <div class="stat-value" style="font-size:1.3rem;">Save ${window.KS.Calc.formatINR(loanRes.interestSaved)}</div>
              <div style="font-size:0.84rem; color:var(--ink-secondary);">Using KCC (4%*) instead of 36% local sahukar interest over 6 months.</div>
            </div>

            <div class="bento-card cta-dark" role="button" tabindex="0" data-action="nav" data-view="scan" data-tile-id="scan">
              <div class="bento-card-head"><h3 style="color:#fff;">📷 Quick Photo Scan</h3><span style="font-size:0.8rem; opacity:0.85;">Symptom Wizard</span></div>
              <div style="font-size:0.9rem; opacity:0.92;">Guided chips + Leaf, Soil Card, Pesticide Bottle MRP, or Bank/Govt Form.</div>
              <div style="margin-top:auto;"><span class="btn btn-amber" style="min-height:42px; padding:0 16px;">Scan Now →</span></div>
            </div>

            <div class="bento-card" role="button" tabindex="0" data-action="nav" data-view="legal" data-tile-id="legal">
              <div class="bento-card-head"><h3>🏛️ Land & Legal Readiness</h3><span class="status-badge safe">${st.id}</span></div>
              <div style="font-size:0.85rem; color:var(--ink-secondary);">• ${st.ror}<br/>• Written Lease / Bataidari Checklist<br/>• CIB&RC Banned Pesticide Lookup</div>
            </div>

            <div class="bento-card" role="button" tabindex="0" data-action="nav" data-view="schemes" data-tile-id="schemes">
              <div class="bento-card-head"><h3>📄 Matched Govt Schemes</h3><span class="status-badge safe">${matchedSchemes} Found</span></div>
              <div style="font-size:0.85rem; color:var(--ink-secondary);">PM-KISAN (₹6,000/yr), PMFBY Insurance, KCC (4%*), Soil Health Card & PM-KUSUM.</div>
            </div>

            <div class="bento-card" role="button" tabindex="0" data-action="nav" data-view="crops" data-subtab="journal">
              <div class="bento-card-head"><h3>📓 My Farm Plots</h3><span class="status-badge ${alerts.overdue > 0 ? 'danger' : 'safe'}">${alerts.totalPlots} Plots</span></div>
              <div style="font-size:0.85rem; color:var(--ink-secondary);">${alerts.overdue > 0 ? `${alerts.overdue} task(s) overdue!` : alerts.dueSoon > 0 ? `${alerts.dueSoon} upcoming task(s) this week.` : 'Track sowing date, tasks, expenses & profit offline in IndexedDB.'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
};
