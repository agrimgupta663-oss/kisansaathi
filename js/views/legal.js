/* KisanSaathi — Module 6: Pan-India Land Records (all 28 States + 8 UTs), Farming Laws & CIB&RC Lookup */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderLegal = function () {
  const { prefs, route } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const st = window.KS.getStateById(prefs.stateId);
  const activeTab = route.subtab || 'records';

  const tabs = [
    { id: 'records', label: '🗺️ State Land Records (All 36)' },
    { id: 'laws', label: '⚖️ Legal Checklists & Rights' },
    { id: 'pesticides', label: '🧪 Banned Pesticide Lookup' }
  ];

  let content = '';
  if (activeTab === 'records') {
    content = `
      <div class="card" style="background:var(--surface-green); border-color:var(--brand-light); margin-bottom:16px;">
        <div class="card-head">
          <div>
            <span class="status-badge safe">Your Selected State</span>
            <h2 class="card-title" style="margin-top:6px;">${st.name} — ${st.ror}</h2>
          </div>
          <button class="listen-btn" data-action="speak-text" data-text="${(st.name + '. Land record name is ' + st.ror + '. ' + st.unitNote).replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
        </div>
        <p style="margin:0 0 12px; font-size:0.92rem; color:var(--ink-secondary);">
          <strong>Local Unit Note:</strong> ${st.unitNote}
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a class="btn btn-primary" href="${st.portal}" target="_blank" rel="noopener">Open ${st.portalLabel} ↗</a>
          <a class="btn btn-outline" href="https://agristack.gov.in" target="_blank" rel="noopener">AgriStack Farmer ID ↗</a>
          <a class="btn btn-outline" href="https://dilrmp.gov.in" target="_blank" rel="noopener">DILRMP / ULPIN ↗</a>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">All 28 States & 8 Union Territories — Official Land Record Directory</h2>
          <input id="state-search" type="search" placeholder="Search state or term (e.g. 7/12, Jamabandi)…" style="min-height:42px; padding:6px 14px; border-radius:999px; border:1.5px solid var(--border-strong); min-width:240px;" />
        </div>
        <div class="grid-2" id="state-directory-grid">
          ${window.KS.STATES.map(
            (s) => `
            <div class="stat-box state-dir-item" data-search="${(s.name + ' ' + s.ror + ' ' + s.unitLabel + ' ' + s.portalLabel).toLowerCase()}" style="display:flex; flex-direction:column; gap:6px; border-color:${s.id === st.id ? 'var(--brand)' : 'var(--border)'}; background:${s.id === st.id ? 'var(--surface-green)' : 'var(--bg-canvas)'};">
              <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
                <strong>${s.name}</strong>
                <button class="pill-btn ${s.id === st.id ? 'active' : ''}" data-action="set-state-btn" data-state="${s.id}" style="min-height:30px; padding:0 10px; font-size:0.75rem;">${s.id === st.id ? 'Selected' : 'Use'}</button>
              </div>
              <div style="font-size:0.86rem; color:var(--brand-dark); font-weight:700;">${s.ror}</div>
              <div style="font-size:0.8rem; color:var(--ink-muted);">Unit: ${s.unitLabel}</div>
              <a href="${s.portal}" target="_blank" rel="noopener" style="font-size:0.82rem; font-weight:700;">${s.portalLabel} ↗</a>
            </div>`
          ).join('')}
        </div>
      </div>
    `;
  } else if (activeTab === 'laws') {
    content = `
      <div class="grid-2">
        ${window.KS.LEGAL_GUIDES.map(
          (g) => `
          <div class="card" style="margin-top:0; display:flex; flex-direction:column; gap:10px;">
            <div class="card-head" style="margin-bottom:0;">
              <h2 class="card-title" style="font-size:1.02rem;">${g.icon} ${g.title}</h2>
              <button class="listen-btn icon-only" data-action="speak-text" data-text="${(g.title + '. ' + g.points.join(' ')).replace(/"/g, '&quot;')}">🔊</button>
            </div>
            <span class="status-badge ${g.tag}" style="align-self:flex-start;">${g.tag === 'danger' ? 'High Risk / Critical' : g.tag === 'caution' ? 'Watch Carefully' : 'Essential Right'}</span>
            <ul style="margin:0; padding-left:18px; font-size:0.88rem; color:var(--ink-secondary); display:flex; flex-direction:column; gap:5px;">
              ${g.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
            <div style="margin-top:auto;">
              <a class="source-tag" href="${g.source.url}" target="_blank" rel="noopener">🏛️ ${g.source.label} ↗</a>
            </div>
          </div>`
        ).join('')}
      </div>
    `;
  } else {
    content = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">🧪 CIB&RC Pesticide Ban & Safety Quick Lookup</h2>
          <a class="source-tag" href="https://ppqs.gov.in" target="_blank" rel="noopener">Official CIB&RC / PPQS ↗</a>
        </div>
        <div class="disclaimer-banner">
          <span>⚠️</span>
          <div>Illustrative reference subset only — gazette notifications update regularly. Always check the official <a href="https://ppqs.gov.in" target="_blank" rel="noopener">ppqs.gov.in</a> list & exact crop label on the bottle BEFORE buying!</div>
        </div>
        <div class="field" style="margin-bottom:14px;">
          <label for="pest-search">Search chemical name (e.g. Endosulfan, Monocrotophos, Glyphosate, Neem Oil)</label>
          <input id="pest-search" type="search" placeholder="Type pesticide name…" />
        </div>
        <div class="grid-2" id="pest-lookup-grid">
          ${window.KS.PESTICIDE_LOOKUP.map((p) => {
            const cls = p.status === 'banned' ? 'danger' : p.status === 'restricted' || p.status === 'caution' ? 'caution' : 'safe';
            const lbl = p.status === 'banned' ? '🔴 BANNED' : p.status === 'restricted' ? '🟡 RESTRICTED' : p.status === 'caution' ? '🟡 CHECK MRL/LABEL' : '🟢 BIO / SAFER';
            return `
              <div class="stat-box pest-item" data-search="${(p.name + ' ' + p.status + ' ' + p.summary).toLowerCase()}">
                <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap;">
                  <strong>${p.name}</strong>
                  <span class="status-badge ${cls}">${lbl}</span>
                </div>
                <p style="margin:6px 0 0; font-size:0.86rem; color:var(--ink-secondary);">${p.summary}</p>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="anim-view">
      <div class="view-header">
        <div class="view-title-group">
          <div class="view-icon-badge"><img src="assets/images/tile-legal.jpg" alt="" /></div>
          <div>
            <h1 class="view-title">${t('tiles.legal.title')}</h1>
            <p class="view-subtitle">Land rights, mutation traps, leases, seeds/pesticides law & fraud aid</p>
          </div>
        </div>
        <a class="btn btn-danger" href="tel:15100" style="min-height:44px;">⚖️ Free Legal Aid: 15100</a>
      </div>

      <div class="disclaimer-banner">
        <span>📜</span>
        <div><strong>Legal Disclaimer:</strong> Plain-language education only — NOT formal legal advice. Land, tenancy, and stamp-duty laws are <strong>state subjects</strong> in India. For disputes, consult a licensed advocate, Patwari/Tehsildar, or free NALSA Legal Aid (<strong>15100</strong>).</div>
      </div>

      <div class="subtabs">
        ${tabs.map((tb) => `<button class="subtab-btn ${activeTab === tb.id ? 'active' : ''}" data-action="nav" data-view="legal" data-subtab="${tb.id}">${tb.label}</button>`).join('')}
      </div>

      ${content}
    </div>
  `;
};
