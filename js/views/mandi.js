/* KisanSaathi Phase 3 — Mandi Prices, 6-Week Trend Sparkline, Net Profit & WhatsApp Share */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderMandi = function () {
  const { prefs, route } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const st = window.KS.getStateById(prefs.stateId);
  const dist = window.KS.getDistrict ? window.KS.getDistrict(prefs.stateId, prefs.districtId) : { name: st.name };
  const cropId = route.cropId || prefs.lastCrop || 'wheat';
  const crop = window.KS.CROPS.find((c) => c.id === cropId) || window.KS.CROPS[0];
  const mspInfo = window.KS.MSP_BENCHMARKS[crop.id] || { msp: null, seasonNote: 'Verify current state procurement.' };
  const rawMandis = window.KS.SAMPLE_MANDIS[crop.id] || window.KS.SAMPLE_MANDIS.wheat;
  const qty = Math.max(1, Math.round(crop.yieldQPerAcre * (prefs.landAcres || 2)));
  const ranked = window.KS.Calc.rankMandis(rawMandis, qty, 18, 0);
  const maxNet = Math.max(...ranked.map((r) => r.calc.netTotal), 1);
  const best = ranked[0];

  const trend = window.KS.MandiAdapter.buildTrend(crop.id, best.pricePerQtl, mspInfo.msp);
  const sparkSvg = window.KS.MandiAdapter.renderSparklineSvg(trend.points, mspInfo.msp);
  const waMsg = `KisanSaathi Mandi Plan (${st.name}): ${crop.name} • ${qty} qtl. Best net option: ${best.name} = ${window.KS.Calc.formatINR(best.calc.netTotal)} (${window.KS.Calc.formatINR(best.calc.netPerQtl)}/qtl after diesel/loading). Always verify live rate on enam.gov.in!`;
  const speakSummary = `${crop.name}. Best net profit option for ${qty} quintal is ${best.name}, about ${best.calc.netPerQtl} rupees per quintal after diesel and loading. ${trend.label}. ${trend.reason}`;
  const mandiBadge = window.KS_MANDI_PROXY_URL
    ? '<span class="status-badge safe">🟢 Live Agmarknet Proxy Ready</span>'
    : '<span class="status-badge caution">Sample Data • Proxy Ready</span>';

  return `
    <div class="anim-view">
      <div class="view-header">
        <div class="view-title-group">
          <div class="view-icon-badge"><img src="assets/images/tile-mandi.jpg" alt="" /></div>
          <div>
            <h1 class="view-title">${t('tiles.mandi.title')}</h1>
            <p class="view-subtitle">Gross price isn’t enough — subtract diesel, loading & distance first!</p>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          ${mandiBadge}
          <a class="pill-btn" href="${window.KS.Calc.buildWhatsAppShareUrl(waMsg)}" target="_blank" rel="noopener">📲 Share WhatsApp</a>
          <button class="listen-btn" data-action="speak-text" data-text="${speakSummary.replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
        </div>
      </div>

      <div class="disclaimer-banner">
        <span>⚠️</span>
        <div><strong>Sample Mandi Data + Verified PIB MSP Benchmarks:</strong> Deploy <code>backend/mandi-proxy.example.js</code> for live Agmarknet daily prices (zero frontend keys!). Verify live auctions at <a href="https://enam.gov.in" target="_blank" rel="noopener">enam.gov.in</a> or <a href="https://agmarknet.gov.in" target="_blank" rel="noopener">agmarknet.gov.in</a>.</div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card" style="margin-top:0;">
          <h2 class="card-title" style="margin-bottom:10px;">Your Selling Inputs</h2>
          <div class="field" style="margin-bottom:10px;">
            <label for="mandi-crop">Select Crop</label>
            <select id="mandi-crop" data-mandi-recalc>
              ${window.KS.CROPS.map((c) => `<option value="${c.id}" ${c.id === crop.id ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div class="field"><label for="mandi-qty">Quantity (Quintals)</label><input id="mandi-qty" type="number" min="1" step="1" value="${qty}" data-mandi-recalc /></div>
            <div class="field"><label for="mandi-rate">Transport (₹/km × 2)</label><input id="mandi-rate" type="number" min="5" step="1" value="18" data-mandi-recalc /></div>
          </div>
          <div class="info-banner" style="margin-top:12px; margin-bottom:0;">
            <span>🏛️</span>
            <div><strong>MSP Reference:</strong> ${mspInfo.msp ? `<strong>${window.KS.Calc.formatINR(mspInfo.msp)} / qtl</strong> — ` : ''}${mspInfo.seasonNote}</div>
          </div>
        </div>

        <div class="card" style="margin-top:0;">
          <div class="card-head" style="margin-bottom:6px;">
            <h2 class="card-title">6-Week Price Trend & Signal</h2>
            <span class="status-badge ${trend.signal === 'rising' ? 'safe' : trend.signal === 'store' ? 'danger' : 'caution'}">${trend.label}</span>
          </div>
          ${sparkSvg}
          <p style="margin:6px 0 0; font-size:0.86rem; color:var(--ink-secondary);">${trend.reason}</p>
        </div>
      </div>

      <div class="card" id="mandi-results-wrap">
        <div class="card-head">
          <h2 class="card-title">Ranked by Actual Take-Home Profit (After Diesel & Loading)</h2>
          <span class="status-badge safe">Winner: ${best.name}</span>
        </div>

        ${ranked.map((m, idx) => {
          const pct = Math.max(8, Math.round((m.calc.netTotal / maxNet) * 100));
          const trendBadge = m.trend === 'up' ? '🟢 Rising' : m.trend === 'down' ? '🔴 Falling' : m.trend === 'fixed' ? '🔵 Fixed MSP' : '🟡 Stable';
          return `
            <div class="stat-box" style="margin-bottom:12px; border-width:${idx === 0 ? '2px' : '1px'}; border-color:${idx === 0 ? 'var(--brand)' : 'var(--border)'}; background:${idx === 0 ? 'var(--surface-green)' : 'var(--bg-canvas)'};">
              <div class="bar-meta" style="flex-wrap:wrap; margin-bottom:6px;">
                <span>${idx === 0 ? '🏆 ' : ''}${m.name} (${m.distanceKm} km) ${m.eNam ? '<span class="status-badge neutral" style="font-size:0.7rem; padding:1px 7px;">eNAM</span>' : ''}</span>
                <span style="color:var(--brand-dark);">${window.KS.Calc.formatINR(m.calc.netTotal)} total (${window.KS.Calc.formatINR(m.calc.netPerQtl)}/qtl net)</span>
              </div>
              <div class="bar-track" style="margin-bottom:8px;"><div class="bar-fill ${idx === 0 ? 'best' : idx === ranked.length - 1 ? 'warn' : ''} mandi-bar-fill" style="width:${pct}%;"></div></div>
              <div style="display:flex; gap:14px; flex-wrap:wrap; font-size:0.82rem; color:var(--ink-secondary);">
                <span>Quote: <strong>${window.KS.Calc.formatINR(m.pricePerQtl)}/qtl</strong></span>
                <span>Round-trip Transport: <strong>−${window.KS.Calc.formatINR(m.calc.transport)}</strong></span>
                <span>Loading/Misc: <strong>−${window.KS.Calc.formatINR(m.calc.loading)}</strong></span>
                <span>${trendBadge}</span>
              </div>
            </div>`;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Smart Selling, Storage & Nearby Yards (${dist.name})</h2>
          <button class="pill-btn" data-action="nav" data-view="schemes" data-subtab="hubs">📍 Find Cold Storage / Mandi →</button>
        </div>
        <div class="grid-2">
          ${window.KS.SELLING_TIPS.map((tip) => `<div class="stat-box"><strong>${tip.icon} ${tip.title}</strong><p style="margin:6px 0 0; font-size:0.88rem; color:var(--ink-secondary);">${tip.text}</p></div>`).join('')}
        </div>
      </div>
    </div>
  `;
};
