/* KisanSaathi Phase 2 — Main App Shell, Router, Voice Dock, Journal CRUD, Symptom Wizard & PWA Controls */
(function () {
  const Store = window.KS.Store;
  const Voice = window.KS.Voice;
  const appRoot = document.getElementById('app-root');

  let voiceSheetOpen = false;
  let toastTimer = null;
  let tourActive = false;
  let tourStep = 0;
  let lastScanInspection = null;
  let scanPart = '';
  let scanSign = '';
  let deferredInstallPrompt = null;
  let commMediaRecorder = null;
  let commAudioChunks = [];
  let pendingCommAudioUrl = null;

  function showToast(msg, ms = 3200) {
    let el = document.getElementById('ks-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ks-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.display = 'none'; }, ms);
  }

  function renderTopbar() {
    const { prefs } = Store;
    const t = (k) => window.KS.t(prefs.lang, k);
    const isOnline = navigator.onLine !== false;
    return `
      <header class="topbar">
        <div class="topbar-inner">
          <button class="topbar-brand" data-action="nav" data-view="home" aria-label="KisanSaathi Home">
            <span class="brand-mark" style="width:36px; height:36px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22V12"/>
                <path d="M12 12C12 7 7 4 3 4c0 5 3 8 9 8Z"/>
                <path d="M12 12c0-5 5-8 9-8 0 5-3 8-9 8Z"/>
              </svg>
            </span>
            <span>${t('brand')}</span>
          </button>

          <div class="topbar-actions">
            <label class="pill-select">
              <span aria-hidden="true">📍</span>
              <select data-action="set-state" aria-label="Select State or UT">
                ${window.KS.STATES.map((s) => `<option value="${s.id}" ${s.id === prefs.stateId ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </label>

            <label class="pill-select">
              <span aria-hidden="true">🌐</span>
              <select data-action="set-lang" aria-label="Select Language">
                ${window.KS.LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === prefs.lang ? 'selected' : ''}>${l.label}</option>`).join('')}
              </select>
            </label>

            <div class="mode-switch" role="group" aria-label="View Mode">
              <button class="${prefs.viewMode === 'simple' ? 'active' : ''}" data-action="set-mode" data-mode="simple">${t('simpleMode')}</button>
              <button class="${prefs.viewMode === 'detailed' ? 'active' : ''}" data-action="set-mode" data-mode="detailed">${t('detailedMode')}</button>
            </div>

            <button class="pill-btn ${prefs.autoSpeak ? 'active' : ''}" data-action="toggle-autospeak" title="Toggle Auto-Speak">
              <span>${prefs.autoSpeak ? '🔊' : '🔈'}</span><span>${t('autoSpeak')}</span>
            </button>

            <button class="pill-btn ${prefs.fastMode ? 'amber-active' : ''}" data-action="toggle-fast" title="Low-motion fast mode for older phones">
              <span>⚡</span><span>${t('fastMode')}</span>
            </button>

            <span class="online-pill ${isOnline ? '' : 'offline'}" title="Network Status">${isOnline ? '● ' + t('onlineTag') : '○ ' + t('offlineTag')}</span>

            ${deferredInstallPrompt ? `<button class="pill-btn active" data-action="install-pwa">📲 ${t('installApp')}</button>` : ''}

            <button class="pill-btn" data-action="start-tour" id="tour-trigger-btn">❓ ${t('guideBtn')}</button>
            <button class="pill-btn" data-action="show-welcome">🌅 ${t('replayWelcome')}</button>
          </div>
        </div>
      </header>
    `;
  }

  function renderVoiceDock() {
    const { prefs, route } = Store;
    const t = (k) => window.KS.t(prefs.lang, k);
    const listening = Voice.listening;
    const speaking = Voice.speaking;
    return `
      <nav class="voice-dock" aria-label="Global voice and navigation dock">
        <div class="voice-dock-inner">
          <button class="dock-btn ${route.view === 'home' ? 'active' : ''}" data-action="nav" data-view="home" id="dock-home-btn">
            <span style="font-size:1.25rem;" aria-hidden="true">🏠</span><span>${t('home')}</span>
          </button>
          <button class="dock-btn" data-action="go-back">
            <span style="font-size:1.25rem;" aria-hidden="true">←</span><span>${t('back')}</span>
          </button>
          <div class="dock-mic-wrap ${listening ? 'listening' : ''}" id="dock-mic-spotlight">
            <span class="dock-mic-ring" aria-hidden="true"></span>
            <button class="dock-mic-btn" data-action="toggle-voice" aria-label="${t('speak')}" title="${t('speak')}">
              ${listening
                ? '<div class="soundwave" style="color:#fff;"><span></span><span></span><span></span><span></span><span></span></div>'
                : '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>'}
            </button>
          </div>
          <button class="dock-btn ${speaking ? 'active' : ''}" data-action="dock-audio">
            <span style="font-size:1.25rem;" aria-hidden="true">${speaking ? '⏹️' : '🔊'}</span><span>${speaking ? t('stop') : t('audio')}</span>
          </button>
          <a class="dock-btn" href="tel:18001801551" style="text-decoration:none; color:var(--danger-dark);">
            <span style="font-size:1.25rem;" aria-hidden="true">📞</span><span>1800-1551</span>
          </a>
        </div>
      </nav>
    `;
  }

  function renderVoiceSheet() {
    if (!voiceSheetOpen) return '';
    const { prefs } = Store;
    const t = (k) => window.KS.t(prefs.lang, k);
    const isHi = prefs.lang === 'hi';
    const examples = isHi
      ? ['मुझे लोन लेना है', 'खेत डायरी और खर्च', '7 दिन का मौसम', 'गेहूँ का मंडी रेट', 'पौधे की फोटो जांच', 'बैन दवाई लिस्ट']
      : ['I need a loan', 'My farm journal', '7 day weather', 'Wheat mandi price', 'Scan yellow leaf', 'Banned pesticide list'];

    return `
      <div class="voice-sheet" role="dialog" aria-label="Voice Command Assistant">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="color:var(--brand-dark); font-size:1rem;">🎤 ${Voice.listening ? t('voiceListening') : t('voiceTitle')}</strong>
          <button class="pill-btn" data-action="close-voice-sheet" style="min-height:32px; padding:0 10px;">✕</button>
        </div>
        ${!Voice.isSupported ? `<p style="font-size:0.84rem; color:var(--caution); margin:8px 0 0;">${t('voiceNoSupport')}</p>` : ''}
        <form id="voice-text-form" style="display:flex; gap:8px; margin-top:10px;">
          <input id="voice-text-input" type="text" placeholder="${t('voicePlaceholder')}" style="flex:1; min-height:44px; padding:8px 14px; border-radius:999px; border:1.5px solid var(--border-strong);" />
          <button type="submit" class="btn btn-primary" style="min-height:44px; padding:0 18px;">${t('voiceGo')}</button>
        </form>
        <div class="voice-sheet-chips">
          ${examples.map((ex) => `<button class="voice-example-chip" data-action="run-voice-phrase" data-phrase="${ex}">${ex}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function renderTourBanner() {
    if (!tourActive) return '';
    const isHi = Store.prefs.lang === 'hi';
    const steps = isHi
      ? [
          { text: 'यह बड़ा माइक बटन है! इस पर दबाकर बोलें — जैसे "खेत डायरी" या "मुझे लोन लेना है" — ऐप खुद वहां ले जाएगा।' },
          { text: 'हर कार्ड के कोने में 🔊 बटन है — उसे दबाकर पूरी जानकारी आवाज़ में सुनें।' },
          { text: 'कहीं भी खो जाएं तो बस "होम" बटन दबाएं या बोलें "होम"!' }
        ]
      : [
          { text: 'This big glowing button is your voice guide! Say "My farm journal", "7 day weather", or "I need a loan".' },
          { text: 'Tap the 🔊 icon on any card to hear it read aloud in your language.' },
          { text: 'Never get lost — tap Home or say "Home" anytime from any screen!' }
        ];
    return `
      <div class="tour-banner" role="dialog" aria-label="Quick Guide">
        <div style="font-size:0.9rem; line-height:1.4;">${steps[tourStep].text}</div>
        <div style="display:flex; gap:6px; flex-shrink:0;">
          <button class="btn btn-amber" data-action="tour-next" style="min-height:38px; padding:0 14px; font-size:0.84rem;">${tourStep < steps.length - 1 ? (isHi ? 'आगे' : 'Next') : (isHi ? 'समझ गया' : 'Done')}</button>
          <button class="pill-btn" data-action="tour-end" style="min-height:38px; padding:0 10px;">✕</button>
        </div>
      </div>
    `;
  }

  function applyTourSpotlight() {
    document.querySelectorAll('.tour-active').forEach((el) => el.classList.remove('tour-active'));
    if (!tourActive) return;
    const selectors = ['#dock-mic-spotlight', '.farmer-tile, .bento-card', '#dock-home-btn'];
    const target = document.querySelector(selectors[tourStep]);
    if (target) target.classList.add('tour-active');
  }

  function renderView() {
    const { view } = Store.route;
    if (view === 'crops') return window.KS.Views.renderCrops();
    if (view === 'scan') return window.KS.Views.renderScan();
    if (view === 'mandi') return window.KS.Views.renderMandi();
    if (view === 'loans') return window.KS.Views.renderLoans();
    if (view === 'schemes') return window.KS.Views.renderSchemes();
    if (view === 'legal') return window.KS.Views.renderLegal();
    return window.KS.Views.renderHome();
  }

  function render() {
    const { prefs } = Store;
    const t = (k) => window.KS.t(prefs.lang, k);
    document.body.classList.toggle('fast-mode', Boolean(prefs.fastMode));

    if (!prefs.visitedWelcome) {
      appRoot.innerHTML = window.KS.Views.renderWelcome();
      return;
    }

    appRoot.innerHTML = `
      <div class="app-shell">
        ${renderTopbar()}
        <main class="main-container" id="main-content">${renderView()}</main>
        <footer class="footer-note"><span>${t('footerLeft')}</span><span>${t('footerRight')}</span></footer>
      </div>
      ${renderVoiceDock()}
      ${renderVoiceSheet()}
      ${renderTourBanner()}
    `;

    applyTourSpotlight();
    bindDynamicInputs();
  }

  function handleVoicePhrase(phrase) {
    const intent = window.KS.parseVoiceIntent(phrase);
    const isHi = Store.prefs.lang === 'hi';
    const reply = isHi ? intent.replyHi : intent.replyEn;
    showToast(`🎤 "${phrase}" → ${reply}`);

    if (intent.action === 'stop') { Voice.stopSpeaking(); voiceSheetOpen = false; render(); return; }
    if (intent.action === 'replay') { Voice.replay(Store.prefs.lang); voiceSheetOpen = false; render(); return; }
    if (intent.action === 'back') { Store.goBack(); Voice.speak(reply, Store.prefs.lang); voiceSheetOpen = false; render(); return; }
    if (intent.action === 'mode') { Store.updatePrefs({ viewMode: intent.mode }); Voice.speak(reply, Store.prefs.lang); voiceSheetOpen = false; render(); return; }
    if (intent.action === 'home') { Voice.speak(reply, Store.prefs.lang); voiceSheetOpen = false; Store.navigate('home'); return; }
    if (intent.action === 'navigate') {
      Voice.speak(reply, Store.prefs.lang);
      voiceSheetOpen = false;
      const tile = document.querySelector(`[data-tile-id="${intent.view}"]`);
      if (tile && Store.route.view === 'home') {
        tile.classList.add('voice-target-active');
        setTimeout(() => Store.navigate(intent.view, { subtab: intent.subtab, cropId: intent.cropId }), 380);
      } else {
        Store.navigate(intent.view, { subtab: intent.subtab, cropId: intent.cropId });
      }
      return;
    }
    Voice.speak(reply, Store.prefs.lang);
  }

  function bindDynamicInputs() {
    const voiceForm = document.getElementById('voice-text-form');
    if (voiceForm) {
      voiceForm.onsubmit = (e) => {
        e.preventDefault();
        const val = document.getElementById('voice-text-input')?.value?.trim();
        if (val) handleVoicePhrase(val);
      };
    }

    // Add Plot form (Phase 2 IndexedDB Journal)
    const addPlotForm = document.getElementById('add-plot-form');
    if (addPlotForm) {
      addPlotForm.onsubmit = async (e) => {
        e.preventDefault();
        const name = document.getElementById('plot-name')?.value?.trim();
        const cropId = document.getElementById('plot-crop')?.value || 'wheat';
        const acres = Math.max(0.1, Number(document.getElementById('plot-acres')?.value) || 1);
        const sowingDate = document.getElementById('plot-sown')?.value || new Date().toISOString().slice(0, 10);
        if (!name) return;
        await window.KS.Journal.savePlot({
          id: 'plot_' + Date.now(), name, cropId, acres, sowingDate, doneSteps: [], entries: []
        });
        showToast(`📓 Saved plot "${name}"!`);
        render();
      };
    }

    // Add expense / income entry forms
    document.querySelectorAll('.plot-entry-form').forEach((form) => {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const plotId = form.dataset.plotId;
        const plot = window.KS.Journal.plots.find((p) => p.id === plotId);
        if (!plot) return;
        const type = form.querySelector('[name="type"]').value;
        const note = form.querySelector('[name="note"]').value.trim();
        const amount = Math.max(1, Number(form.querySelector('[name="amount"]').value) || 0);
        plot.entries = plot.entries || [];
        plot.entries.push({ type, note, amount, date: new Date().toISOString().slice(0, 10) });
        await window.KS.Journal.savePlot(plot);
        showToast(type === 'income' ? `🟢 Added +₹${amount}` : `🔴 Logged −₹${amount}`);
        render();
      };
    });

    // Unit converters
    const recalcLand = () => {
      const val = document.getElementById('unit-val')?.value || 0;
      const from = document.getElementById('unit-from')?.value || 'acre';
      const st = window.KS.getStateById(Store.prefs.stateId);
      const res = window.KS.Calc.convertLand(val, from, st);
      document.getElementById('unit-out-local').textContent = `${res.local} ${st.unit}`;
      document.getElementById('unit-out-acre').textContent = res.acre;
      document.getElementById('unit-out-ha').textContent = res.hectare;
      document.getElementById('unit-out-sqft').textContent = res.sqft.toLocaleString('en-IN');
      Store.prefs.landAcres = Math.max(0.1, res.acre);
    };
    document.querySelectorAll('[data-unit-calc]').forEach((el) => el.addEventListener('input', recalcLand));

    const recalcWeight = () => {
      const val = document.getElementById('w-val')?.value || 0;
      const from = document.getElementById('w-from')?.value || 'quintal';
      const res = window.KS.Calc.convertWeight(val, from);
      const out = document.getElementById('w-out-summary');
      if (out) out.textContent = `${res.kg} kg • ${res.mann} mann • ${res.quintal} qtl • ${res.tonne} tonne`;
    };
    document.querySelectorAll('[data-weight-calc]').forEach((el) => el.addEventListener('input', recalcWeight));

    // Mandi live re-rank
    document.querySelectorAll('[data-mandi-recalc]').forEach((el) => {
      el.addEventListener('change', () => {
        const cropId = document.getElementById('mandi-crop')?.value || 'wheat';
        if (el.id === 'mandi-crop') { Store.navigate('mandi', { cropId, replace: true }); return; }
        const qty = Number(document.getElementById('mandi-qty')?.value) || 1;
        const rate = Number(document.getElementById('mandi-rate')?.value) || 18;
        const raw = window.KS.SAMPLE_MANDIS[cropId] || window.KS.SAMPLE_MANDIS.wheat;
        const ranked = window.KS.Calc.rankMandis(raw, qty, rate, 0);
        const maxNet = Math.max(...ranked.map((r) => r.calc.netTotal), 1);
        const wrap = document.getElementById('mandi-results-wrap');
        if (!wrap) return;
        const best = ranked[0];
        wrap.innerHTML = `
          <div class="card-head">
            <h2 class="card-title">Ranked by Actual Take-Home Profit (After Diesel & Loading)</h2>
            <span class="status-badge safe">Winner: ${best.name}</span>
          </div>
          ${ranked.map((m, idx) => {
            const pct = Math.max(8, Math.round((m.calc.netTotal / maxNet) * 100));
            return `<div class="stat-box" style="margin-bottom:12px; border-width:${idx === 0 ? '2px' : '1px'}; border-color:${idx === 0 ? 'var(--brand)' : 'var(--border)'}; background:${idx === 0 ? 'var(--surface-green)' : 'var(--bg-canvas)'};">
              <div class="bar-meta" style="flex-wrap:wrap; margin-bottom:6px;">
                <span>${idx === 0 ? '🏆 ' : ''}${m.name} (${m.distanceKm} km)</span>
                <span style="color:var(--brand-dark);">${window.KS.Calc.formatINR(m.calc.netTotal)} total (${window.KS.Calc.formatINR(m.calc.netPerQtl)}/qtl net)</span>
              </div>
              <div class="bar-track" style="margin-bottom:8px;"><div class="bar-fill ${idx === 0 ? 'best' : idx === ranked.length - 1 ? 'warn' : ''} mandi-bar-fill" style="width:${pct}%;"></div></div>
              <div style="display:flex; gap:14px; flex-wrap:wrap; font-size:0.82rem; color:var(--ink-secondary);">
                <span>Quote: <strong>${window.KS.Calc.formatINR(m.pricePerQtl)}/qtl</strong></span>
                <span>Round-trip Transport: <strong>−${window.KS.Calc.formatINR(m.calc.transport)}</strong></span>
                <span>Loading/Misc: <strong>−${window.KS.Calc.formatINR(m.calc.loading)}</strong></span>
              </div>
            </div>`;
          }).join('')}
        `;
      });
    });

    // Loan safety calculator
    const recalcLoan = () => {
      const res = window.KS.Calc.calcLoanSafety({
        totalCost: document.getElementById('ln-cost')?.value,
        expectedYieldQtl: document.getElementById('ln-yield')?.value,
        expectedPricePerQtl: document.getElementById('ln-price')?.value,
        loanAmount: document.getElementById('ln-amount')?.value,
        sahukarRatePct: document.getElementById('ln-sahukar')?.value,
        months: document.getElementById('ln-months')?.value
      });
      const needle = document.getElementById('loan-needle');
      if (needle) needle.style.transform = `rotate(${res.gaugeAngle}deg)`;
      const badge = document.getElementById('loan-risk-badge');
      if (badge) {
        badge.className = `status-badge ${res.risk}`;
        badge.textContent = res.risk === 'safe' ? '🟢 SAFE ZONE' : res.risk === 'caution' ? '🟡 CAUTION — TIGHT MARGIN' : '🔴 HIGH DEBT-TRAP RISK';
      }
      const sm = document.getElementById('loan-safe-max');
      if (sm) sm.innerHTML = `Recommended Safe Max Loan (covers −30% drop): <strong>${window.KS.Calc.formatINR(res.safeMaxLoan)}</strong>`;
      const np = document.getElementById('loan-normal-profit');
      if (np) np.textContent = window.KS.Calc.formatINR(res.normalNetProfit);
      const sp = document.getElementById('loan-shock-profit');
      if (sp) { sp.textContent = window.KS.Calc.formatINR(res.shockNetProfit); sp.style.color = res.shockNetProfit >= 0 ? 'var(--caution)' : 'var(--danger)'; }
      const be = document.getElementById('loan-breakeven');
      if (be) be.textContent = `${window.KS.Calc.formatINR(res.breakEvenPrice)} / quintal`;
      const cmp = document.getElementById('loan-kcc-compare');
      if (cmp) cmp.innerHTML = `KCC interest: <strong>${window.KS.Calc.formatINR(res.kccInterest)}</strong> vs Sahukar: <strong style="color:var(--danger);">${window.KS.Calc.formatINR(res.sahukarInterest)}</strong><br/><strong>You SAVE ${window.KS.Calc.formatINR(res.interestSaved)}!</strong>`;
    };
    document.querySelectorAll('[data-loan-calc]').forEach((el) => el.addEventListener('input', recalcLoan));

    // Photo Doctor chips & upload
    document.querySelectorAll('[data-scan-part]').forEach((btn) => {
      if (btn.dataset.scanPart === scanPart) btn.classList.add('active');
      btn.onclick = () => {
        scanPart = btn.dataset.scanPart === scanPart ? '' : btn.dataset.scanPart;
        document.querySelectorAll('[data-scan-part]').forEach((b) => b.classList.toggle('active', b.dataset.scanPart === scanPart));
      };
    });
    document.querySelectorAll('[data-scan-sign]').forEach((btn) => {
      if (btn.dataset.scanSign === scanSign) btn.classList.add('active');
      btn.onclick = () => {
        scanSign = btn.dataset.scanSign === scanSign ? '' : btn.dataset.scanSign;
        document.querySelectorAll('[data-scan-sign]').forEach((b) => b.classList.toggle('active', b.dataset.scanSign === scanSign));
      };
    });

    const fileInput = document.getElementById('scan-file-input');
    if (fileInput) {
      fileInput.onchange = async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        try {
          lastScanInspection = await window.KS.Vision.compressAndInspect(file);
          const area = document.getElementById('scan-preview-area');
          const img = document.getElementById('scan-preview-img');
          const meta = document.getElementById('scan-meta');
          if (area && img && meta) {
            img.src = lastScanInspection.dataUrl;
            area.style.display = 'block';
            meta.innerHTML = `Compressed: <strong>${lastScanInspection.kb} KB</strong> (${lastScanInspection.width}×${lastScanInspection.height}) • Quality: <strong style="color:${lastScanInspection.qualityStatus === 'good' ? 'var(--safe)' : 'var(--danger)'};">${lastScanInspection.qualityStatus === 'good' ? 'Good Clarity' : 'Needs Retake'}</strong>`;
          }
        } catch (_) { showToast('Could not read image — try a JPG or PNG photo.'); }
      };
    }

    const analyzeBtn = document.getElementById('scan-analyze-btn');
    if (analyzeBtn) {
      analyzeBtn.onclick = async () => {
        const mode = analyzeBtn.dataset.mode || 'plant';
        const question = document.getElementById('scan-question')?.value || '';
        const res = await window.KS.Vision.analyze({ mode, question, inspection: lastScanInspection, part: scanPart, sign: scanSign });
        const card = document.getElementById('scan-result-card');
        if (!card) return;
        const speakRes = `${res.title}. Confidence ${res.confidence} percent. ${res.summary}. ${res.steps.join(' ')}`;
        card.innerHTML = `
          <div class="card-head">
            <h2 class="card-title">2. ${res.title}</h2>
            <span class="status-badge ${res.status}">${res.confidence}% ${res.demo ? 'Demo' : 'Live'} Confidence</span>
          </div>
          <p style="font-size:0.92rem; color:var(--ink-secondary); margin-top:0;">${res.summary}</p>
          <ul class="checklist">${res.steps.map((s) => `<li><span>✓</span><span>${s}</span></li>`).join('')}</ul>
          <div class="info-banner" style="margin-top:12px;"><span>🌿</span><span><strong>Natural / Low-Cost Step:</strong> ${res.organic}</span></div>
          <div class="disclaimer-banner" style="margin-bottom:12px;"><span>⚠️</span><span>${res.caution}</span></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary" data-action="speak-text" data-text="${speakRes.replace(/"/g, '&quot;')}">🔊 Play Voice Answer</button>
            <a class="btn btn-danger" href="tel:18001801551">📞 Ask Kisan Helpline 1800-180-1551</a>
          </div>
        `;
        if (Store.prefs.autoSpeak) Voice.speak(speakRes, Store.prefs.lang);
      };
    }

    const stateSearch = document.getElementById('state-search');
    if (stateSearch) {
      stateSearch.oninput = () => {
        const q = stateSearch.value.trim().toLowerCase();
        document.querySelectorAll('.state-dir-item').forEach((el) => {
          el.style.display = el.dataset.search.includes(q) ? 'flex' : 'none';
        });
      };
    }
    const pestSearch = document.getElementById('pest-search');
    if (pestSearch) {
      pestSearch.oninput = () => {
        const q = pestSearch.value.trim().toLowerCase();
        document.querySelectorAll('.pest-item').forEach((el) => {
          el.style.display = el.dataset.search.includes(q) ? 'block' : 'none';
        });
      };
    }

    // PM-KUSUM Solar Pump calculator
    const recalcSolar = () => {
      const res = window.KS.Calc.calcSolarSavings({
        monthlyDieselCost: document.getElementById('sol-diesel')?.value,
        systemCost: document.getElementById('sol-cost')?.value,
        subsidyPct: document.getElementById('sol-sub')?.value
      });
      const n = document.getElementById('sol-net');
      const p = document.getElementById('sol-payback');
      const s10 = document.getElementById('sol-10y');
      if (n) n.textContent = window.KS.Calc.formatINR(res.netFarmerCost);
      if (p) p.textContent = `${res.paybackYears} yrs`;
      if (s10) s10.textContent = window.KS.Calc.formatINR(res.tenYearSaving);
    };
    document.querySelectorAll('[data-solar-calc]').forEach((el) => el.addEventListener('input', recalcSolar));

    // Community voice-note recording & posting
    const recBtn = document.getElementById('comm-record-btn');
    const recStatus = document.getElementById('comm-rec-status');
    if (recBtn) {
      recBtn.onclick = async () => {
        if (commMediaRecorder && commMediaRecorder.state === 'recording') {
          commMediaRecorder.stop();
          recBtn.textContent = '🎤 Record Voice Note';
          if (recStatus) recStatus.textContent = '✅ Voice note attached — click Post Locally!';
          return;
        }
        if (!navigator.mediaDevices || !window.MediaRecorder) {
          if (recStatus) recStatus.textContent = 'Voice recording unavailable in this browser — type a note instead.';
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          commAudioChunks = [];
          commMediaRecorder = new MediaRecorder(stream);
          commMediaRecorder.ondataavailable = (ev) => { if (ev.data.size > 0) commAudioChunks.push(ev.data); };
          commMediaRecorder.onstop = () => {
            const blob = new Blob(commAudioChunks, { type: 'audio/webm' });
            const reader = new FileReader();
            reader.onload = () => { pendingCommAudioUrl = reader.result; };
            reader.readAsDataURL(blob);
            stream.getTracks().forEach((tr) => tr.stop());
          };
          commMediaRecorder.start();
          recBtn.textContent = '⏹️ Stop Recording';
          if (recStatus) recStatus.textContent = '🔴 Recording… speak your tip or question!';
        } catch (_) {
          if (recStatus) recStatus.textContent = 'Mic permission blocked — type your question instead.';
        }
      };
    }

    const commForm = document.getElementById('community-post-form');
    if (commForm) {
      commForm.onsubmit = (e) => {
        e.preventDefault();
        const st = window.KS.getStateById(Store.prefs.stateId);
        const res = window.KS.Community.addPost({
          state: st.name,
          crop: document.getElementById('comm-crop')?.value || 'wheat',
          author: document.getElementById('comm-author')?.value?.trim() || 'Farmer',
          type: document.getElementById('comm-type')?.value || 'question',
          text: document.getElementById('comm-text')?.value || '',
          audioUrl: pendingCommAudioUrl
        });
        if (!res.ok) { showToast('⚠️ ' + res.error, 4500); return; }
        pendingCommAudioUrl = null;
        showToast('🎙️ Posted locally!');
        render();
      };
    }
  }

  async function refreshWeather() {
    const st = window.KS.getStateById(Store.prefs.stateId);
    const dist = window.KS.getDistrict ? window.KS.getDistrict(Store.prefs.stateId, Store.prefs.districtId) : null;
    Store.weather = await window.KS.Weather.fetchForLocation(st, dist);
    if (Store.prefs.visitedWelcome && (Store.route.view === 'home' || (Store.route.view === 'crops' && Store.route.subtab === 'weather'))) {
      render();
    }
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'speak-text') { e.stopPropagation(); Voice.speak(btn.dataset.text, Store.prefs.lang); showToast('🔊 Playing audio…'); return; }
    if (action === 'set-lang') { Store.updatePrefs({ lang: btn.dataset.lang }); return; }
    if (action === 'enter-site') { Store.updatePrefs({ visitedWelcome: true }); refreshWeather(); if (Store.prefs.autoSpeak) Voice.speak(window.KS.t(Store.prefs.lang, 'chooseNeed'), Store.prefs.lang); return; }
    if (action === 'enter-with-voice') {
      Store.updatePrefs({ visitedWelcome: true }); refreshWeather(); voiceSheetOpen = true; render();
      Voice.startListening({ langCode: Store.prefs.lang, onResult: handleVoicePhrase, onError: () => { render(); showToast(window.KS.t(Store.prefs.lang, 'voiceNoSupport')); } });
      return;
    }
    if (action === 'listen-greeting') { Voice.speak(window.KS.t(Store.prefs.lang, 'greetingVoice'), Store.prefs.lang); return; }
    if (action === 'show-welcome') { Store.updatePrefs({ visitedWelcome: false }); return; }
    if (action === 'set-mode') { Store.updatePrefs({ viewMode: btn.dataset.mode }); return; }
    if (action === 'toggle-autospeak') { const next = !Store.prefs.autoSpeak; Store.updatePrefs({ autoSpeak: next }); showToast(next ? '🔊 Auto-Speak ON' : '🔈 Auto-Speak OFF'); return; }
    if (action === 'toggle-fast') { Store.updatePrefs({ fastMode: !Store.prefs.fastMode }); showToast(Store.prefs.fastMode ? '⚡ Fast Low-Motion Mode ON' : '✨ Smooth 2D Animations ON'); return; }
    if (action === 'install-pwa' && deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      render();
      return;
    }
    if (action === 'nav') {
      voiceSheetOpen = false;
      Store.navigate(btn.dataset.view, { subtab: btn.dataset.subtab || null, cropId: btn.dataset.crop || undefined });
      if (Store.prefs.autoSpeak && btn.dataset.view !== 'home') {
        const title = window.KS.t(Store.prefs.lang, `tiles.${btn.dataset.view}.title`);
        if (title) Voice.speak(title, Store.prefs.lang);
      }
      return;
    }
    if (action === 'go-back') { if (!Store.goBack()) showToast('Already on Home screen.'); return; }
    if (action === 'dock-audio') { if (Voice.speaking) Voice.stopSpeaking(); else Voice.replay(Store.prefs.lang); return; }
    if (action === 'toggle-voice') {
      if (Voice.listening) { Voice.stopListening(); return; }
      voiceSheetOpen = true; render();
      Voice.startListening({ langCode: Store.prefs.lang, onResult: handleVoicePhrase, onError: (err) => { render(); if (err === 'not-allowed') showToast('Mic permission blocked — type below or tap any icon.'); } });
      return;
    }
    if (action === 'close-voice-sheet') { Voice.stopListening(); voiceSheetOpen = false; render(); return; }
    if (action === 'run-voice-phrase') { handleVoicePhrase(btn.dataset.phrase); return; }
    if (action === 'select-crop') { Store.navigate('crops', { subtab: 'advisor', cropId: btn.dataset.crop, replace: true }); return; }
    if (action === 'set-stage') { Store.updatePrefs({ activeDayStage: Number(btn.dataset.stage) || 0 }); return; }
    if (action === 'set-state-btn') { Store.updatePrefs({ stateId: btn.dataset.state }); showToast(`State set to ${window.KS.getStateById(btn.dataset.state).name}`); refreshWeather(); return; }
    if (action === 'filter-schemes') { Store.navigate('schemes', { subtab: 'schemes', query: btn.dataset.filter, replace: true }); return; }
    if (action === 'filter-community') { Store.navigate('schemes', { subtab: 'community', query: btn.dataset.filter, replace: true }); return; }
    if (action === 'delete-comm-post') { window.KS.Community.deletePost(btn.dataset.postId); showToast('🗑️ Post removed.'); render(); return; }
    if (action === 'delete-plot') {
      await window.KS.Journal.deletePlot(btn.dataset.plotId);
      showToast('🗑️ Plot deleted.');
      render();
      return;
    }
    if (action === 'start-tour') {
      tourActive = true; tourStep = 0; render();
      Voice.speak(Store.prefs.lang === 'hi' ? 'यह बड़ा माइक बटन है, इस पर दबाकर बोलें।' : 'This big glowing button is your voice guide. Tap and speak.', Store.prefs.lang);
      return;
    }
    if (action === 'tour-next') { if (tourStep < 2) { tourStep++; render(); } else { tourActive = false; render(); } return; }
    if (action === 'tour-end') { tourActive = false; render(); }
  });

  document.addEventListener('change', async (e) => {
    const el = e.target;
    if (el.dataset.action === 'set-state') { Store.updatePrefs({ stateId: el.value }); refreshWeather(); }
    else if (el.dataset.action === 'set-district') { Store.updatePrefs({ districtId: el.value }); refreshWeather(); }
    else if (el.dataset.action === 'set-lang') { Store.updatePrefs({ lang: el.value }); }
    else if (el.dataset.action === 'set-last-season') { Store.updatePrefs({ lastSeasonCrop: el.value }); }
    else if (el.dataset.action === 'toggle-plot-step') {
      const plot = window.KS.Journal.plots.find((p) => p.id === el.dataset.plotId);
      if (!plot) return;
      const idx = Number(el.dataset.stepIdx);
      plot.doneSteps = plot.doneSteps || [];
      if (el.checked && !plot.doneSteps.includes(idx)) plot.doneSteps.push(idx);
      if (!el.checked) plot.doneSteps = plot.doneSteps.filter((i) => i !== idx);
      await window.KS.Journal.savePlot(plot);
      render();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute('role') === 'button' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      e.target.click();
    }
  });

  window.addEventListener('online', () => { showToast('🟢 Back online!'); render(); refreshWeather(); });
  window.addEventListener('offline', () => { showToast('🔴 Offline mode — saved guides & journal still work!'); render(); });
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    render();
  });

  Voice.onStateChange = () => { if (Store.prefs.visitedWelcome) render(); };
  Store.subscribe(render);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Boot: render immediately (never block first paint on IndexedDB!), then hydrate journal & weather
  render();
  if (Store.prefs.visitedWelcome) refreshWeather();
  if (window.KS.Journal) {
    window.KS.Journal.init().then(() => {
      if (Store.prefs.visitedWelcome) render();
    }).catch(() => {});
  }
})();
