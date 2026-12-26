/* KisanSaathi Phase 3 — Schemes, Official Helplines, Nearby Agri Hubs & Community Voice-Note Board */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderSchemes = function () {
  const { prefs, route } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const st = window.KS.getStateById(prefs.stateId);
  const dist = window.KS.getDistrict ? window.KS.getDistrict(prefs.stateId, prefs.districtId) : { name: st.name };
  const activeTab = route.subtab || 'schemes';
  const filterType = route.query || 'all';

  const tabs = [
    { id: 'schemes', label: '📄 Eligible Schemes' },
    { id: 'hubs', label: '📍 Nearby KVK / Storage / Bank' },
    { id: 'community', label: '🎙️ Farmer Community' },
    { id: 'helplines', label: '🆘 Official Helplines' }
  ];

  let content = '';
  if (activeTab === 'schemes') {
    const filtered = filterType === 'all' ? window.KS.SCHEMES : window.KS.SCHEMES.filter((s) => s.who.includes(filterType));
    content = `
      <div class="card" style="padding:14px 18px; margin-bottom:16px;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:0.9rem;">Filter by Farmer Profile:</strong>
          ${[['all', 'All Schemes'], ['owner', 'Land Owner'], ['tenant', 'Tenant / Bataidar'], ['woman', 'Woman Farmer'], ['fpo', 'Group / FPO']]
            .map(([id, label]) => `<button class="pill-btn ${filterType === id ? 'active' : ''}" data-action="filter-schemes" data-filter="${id}">${label}</button>`)
            .join('')}
        </div>
      </div>

      <div class="grid-2">
        ${filtered.map((s) => `
          <div class="card" style="margin-top:0; display:flex; flex-direction:column; gap:10px;">
            <div class="card-head" style="margin-bottom:0;">
              <h2 class="card-title" style="font-size:1.02rem;">${s.name}</h2>
              <button class="listen-btn icon-only" data-action="speak-text" data-text="${(s.name + '. ' + s.benefit + '. ' + s.warning).replace(/"/g, '&quot;')}" aria-label="Listen">🔊</button>
            </div>
            <div class="status-badge safe" style="align-self:flex-start; white-space:normal;">${s.benefit}</div>
            <div>
              <strong style="font-size:0.84rem; color:var(--ink-secondary);">Documents Needed:</strong>
              <ul style="margin:4px 0 0; padding-left:18px; font-size:0.85rem; color:var(--ink-secondary);">${s.docs.map((d) => `<li>${d}</li>`).join('')}</ul>
            </div>
            <div class="disclaimer-banner" style="margin:0; padding:8px 12px; font-size:0.8rem;"><span>⚠️</span><span>${s.warning}</span></div>
            <div style="margin-top:auto; display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
              <a class="btn btn-primary" href="${s.url}" target="_blank" rel="noopener" style="min-height:40px; padding:0 16px; font-size:0.85rem;">Official Portal ↗</a>
              <span class="source-tag">Verified ${s.lastVerified}</span>
            </div>
          </div>`).join('')}
      </div>
    `;
  } else if (activeTab === 'hubs') {
    const districts = window.KS.getDistrictsForState ? window.KS.getDistrictsForState(prefs.stateId) : [];
    content = `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-head" style="margin-bottom:6px;">
          <div>
            <h2 class="card-title">📍 Find Nearest Agricultural Services (${dist.name}, ${st.name})</h2>
            <div style="font-size:0.84rem; color:var(--ink-secondary);">1-tap live Google Maps search + official government directories (zero fake addresses!).</div>
          </div>
          <label class="pill-select">
            <span>🏘️</span>
            <select data-action="set-district" aria-label="Select District">
              ${districts.map((d) => `<option value="${d.id}" ${d.id === prefs.districtId ? 'selected' : ''}>${d.name}</option>`).join('')}
            </select>
          </label>
        </div>
      </div>

      <div class="grid-2">
        ${window.KS.NEARBY_SERVICES.map((svc) => `
          <div class="card" style="margin-top:0; display:flex; flex-direction:column; gap:10px;">
            <div class="card-head" style="margin-bottom:0;">
              <h2 class="card-title" style="font-size:1.02rem;">${svc.icon} ${svc.title}</h2>
              <button class="listen-btn icon-only" data-action="speak-text" data-text="${(svc.title + '. ' + svc.desc).replace(/"/g, '&quot;')}">🔊</button>
            </div>
            <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">${svc.desc}</p>
            <div style="margin-top:auto; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <a class="btn btn-primary" href="${window.KS.buildNearbyMapUrl(svc.query, dist.name, st.name)}" target="_blank" rel="noopener" style="min-height:42px; font-size:0.85rem;">🗺️ Find Near Me ↗</a>
              <a class="btn btn-outline" href="${svc.portal.url}" target="_blank" rel="noopener" style="min-height:42px; font-size:0.84rem;">${svc.portal.label} ↗</a>
            </div>
          </div>`).join('')}
      </div>
    `;
  } else if (activeTab === 'community') {
    const cropFilter = route.query || 'all';
    const posts = window.KS.Community.getAllPosts(cropFilter);
    content = `
      <div class="danger-banner">
        <span>🛡️</span>
        <div><strong>Anti-Scam Community Rule:</strong> Local preview mode — posts are saved only on your device until a moderated backend database is connected in production. <strong>Never share OTPs, Aadhaar, phone numbers, or instant loan links!</strong></div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">🎙️ Share a Voice Note or Farming Tip</h2>
          <span class="status-badge neutral">Local Preview</span>
        </div>
        <form id="community-post-form" style="display:flex; flex-direction:column; gap:10px;">
          <div class="grid-3">
            <div class="field"><label for="comm-author">Your First Name / Village (Optional)</label><input id="comm-author" type="text" placeholder="e.g. Ramesh • Sitapur" /></div>
            <div class="field"><label for="comm-crop">Crop</label><select id="comm-crop">${window.KS.CROPS.map((c) => `<option value="${c.id}" ${c.id === prefs.lastCrop ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
            <div class="field"><label for="comm-type">Post Type</label><select id="comm-type"><option value="question">❓ Question</option><option value="tip">💡 Farmer Tip</option></select></div>
          </div>
          <div class="field">
            <label for="comm-text">Your Tip or Question (or attach a Voice Note below)</label>
            <textarea id="comm-text" rows="2" placeholder="e.g. Which intercrop worked well in your district?"></textarea>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn btn-amber" id="comm-record-btn">🎤 Record Voice Note</button>
            <span id="comm-rec-status" style="font-size:0.84rem; color:var(--ink-secondary);"></span>
            <button type="submit" class="btn btn-primary" style="margin-left:auto;">Post Locally</button>
          </div>
        </form>
      </div>

      <div class="card" style="padding:14px 18px; margin:16px 0;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <strong style="font-size:0.88rem;">Filter Crop:</strong>
          <button class="pill-btn ${cropFilter === 'all' ? 'active' : ''}" data-action="filter-community" data-filter="all">All</button>
          ${['wheat', 'paddy', 'mustard', 'soybean', 'cotton', 'onion'].map((cid) => `<button class="pill-btn ${cropFilter === cid ? 'active' : ''}" data-action="filter-community" data-filter="${cid}">${cid.charAt(0).toUpperCase() + cid.slice(1)}</button>`).join('')}
        </div>
      </div>

      <div class="grid-2">
        ${posts.map((p) => `
          <div class="card" style="margin-top:0; display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap;">
              <strong style="font-size:0.9rem; color:var(--brand-dark);">${p.author}</strong>
              <span class="status-badge ${p.type === 'tip' ? 'safe' : 'neutral'}">${p.type === 'tip' ? '💡 Tip' : '❓ Question'} • ${p.crop}</span>
            </div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${p.text}</p>
            ${p.audioUrl ? `<audio controls src="${p.audioUrl}" style="width:100%; height:36px;"></audio>` : ''}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:auto;">
              <span class="source-tag">${p.state} • ${p.date}</span>
              <div style="display:flex; gap:6px;">
                <button class="listen-btn icon-only" data-action="speak-text" data-text="${p.text.replace(/"/g, '&quot;')}">🔊</button>
                ${!p.isSeed ? `<button class="pill-btn" data-action="delete-comm-post" data-post-id="${p.id}" style="color:var(--danger); min-height:36px; padding:0 10px;">🗑️</button>` : ''}
              </div>
            </div>
          </div>`).join('')}
      </div>
    `;
  } else {
    content = `
      <div class="card">
        <h2 class="card-title" style="margin-bottom:14px;">Verified Free Government Helplines (Tap to Call)</h2>
        <div class="grid-2">
          ${window.KS.HELPLINES.map((h) => `
            <div class="stat-box" style="display:flex; flex-direction:column; gap:8px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong>${h.name}</strong><span class="status-badge ${h.tag}">${h.number}</span>
              </div>
              <div style="font-size:0.86rem; color:var(--ink-secondary);">${h.desc}</div>
              <div style="font-size:0.8rem; color:var(--ink-muted);">Alt: ${h.alt}</div>
              <a class="btn btn-primary" href="tel:${h.number.replace(/[^0-9]/g, '')}" style="min-height:44px; margin-top:auto;">📞 Call ${h.number}</a>
            </div>`).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="anim-view">
      <div class="view-header">
        <div class="view-title-group">
          <div class="view-icon-badge"><img src="assets/images/tile-schemes.jpg" alt="" /></div>
          <div>
            <h1 class="view-title">${t('tiles.schemes.title')}</h1>
            <p class="view-subtitle">Official .gov.in schemes, nearby KVK/storage hubs, farmer community & helplines</p>
          </div>
        </div>
      </div>
      <div class="subtabs">
        ${tabs.map((tb) => `<button class="subtab-btn ${activeTab === tb.id ? 'active' : ''}" data-action="nav" data-view="schemes" data-subtab="${tb.id}">${tb.label}</button>`).join('')}
      </div>
      ${content}
    </div>
  `;
};
