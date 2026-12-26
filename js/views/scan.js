/* KisanSaathi Phase 2 — Smart Photo Doctor + Zero-Typing Guided Symptom Wizard */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderScan = function () {
  const { prefs, route } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const activeMode = route.subtab || 'plant';

  const modes = [
    { id: 'plant', label: '🌿 Plant / Weed' },
    { id: 'soil', label: '🧪 Soil Health Card' },
    { id: 'bottle', label: '🧴 Pesticide Bottle' },
    { id: 'form', label: '📄 Bank / Govt Form' }
  ];

  const tips = {
    plant: 'Upload a daylight photo OR just tap the visual symptom chips below (zero typing needed!).',
    soil: 'Snap your printed Soil Health Card clearly to understand pH, Organic Carbon & NPK in plain language.',
    bottle: 'Photo of the pesticide/fertilizer label or type its chemical name to check MRP, safety & CIB&RC ban warnings.',
    form: 'Never sign blindly! Review our 5-box checklist before signing any bank, KCC, or lease paper.'
  };

  const proxyStatus = window.KS_VISION_PROXY_URL
    ? '<span class="status-badge safe">🟢 Live Vision Proxy Connected</span>'
    : '<span class="status-badge caution">Demo Mode • Proxy Ready</span>';

  return `
    <div class="anim-view">
      <div class="view-header">
        <div class="view-title-group">
          <div class="view-icon-badge"><img src="assets/images/tile-scan.jpg" alt="" /></div>
          <div>
            <h1 class="view-title">${t('tiles.scan.title')}</h1>
            <p class="view-subtitle">${t('tiles.scan.desc')}</p>
          </div>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          ${proxyStatus}
          <a class="btn btn-danger" href="tel:18001801551" style="min-height:44px;">📞 Free Help 1800-180-1551</a>
        </div>
      </div>

      <div class="disclaimer-banner">
        <span>ℹ️</span>
        <div><strong>Phase 2 Smart Doctor:</strong> Image compression & blur checks run live in-browser. To connect live Gemini Vision AI, deploy <code>backend/vision-proxy.example.js</code> (zero frontend secret keys!). Until then, diagnoses run clearly labeled as <strong>DEMO / Symptom Guide</strong> — call <strong>1800-180-1551</strong> before spraying!</div>
      </div>

      <div class="subtabs">
        ${modes.map((m) => `<button class="subtab-btn ${activeMode === m.id ? 'active' : ''}" data-action="nav" data-view="scan" data-subtab="${m.id}">${m.label}</button>`).join('')}
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:8px;">1. Upload Photo or Pick Symptom Chips</h2>
          <p style="font-size:0.9rem; color:var(--ink-secondary); margin-top:0;">${tips[activeMode]}</p>

          <label class="upload-zone" for="scan-file-input" style="display:block;">
            <input id="scan-file-input" type="file" accept="image/*" capture="environment" class="sr-only" />
            <div style="font-size:2.4rem; margin-bottom:6px;">📷</div>
            <div style="font-weight:800; color:var(--brand-dark);">Tap to Take Photo or Choose from Gallery</div>
            <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:4px;">Auto-compressed for 2G/3G • JPG / PNG / WebP</div>
          </label>

          <div id="scan-preview-area" style="margin-top:12px; display:none; text-align:center;">
            <img id="scan-preview-img" class="preview-img" alt="Uploaded preview" />
            <div id="scan-meta" style="font-size:0.82rem; color:var(--ink-muted); margin-top:6px;"></div>
          </div>

          ${activeMode === 'plant' ? `
            <div style="margin-top:14px;">
              <div style="font-size:0.84rem; font-weight:700; color:var(--ink-secondary); margin-bottom:6px;">Where is the problem? (Tap)</div>
              <div class="chip-row" id="scan-part-chips">
                ${window.KS.SYMPTOM_PARTS.map((p) => `<button type="button" class="pill-btn" data-scan-part="${p.id}">${p.icon} ${p.label}</button>`).join('')}
              </div>
              <div style="font-size:0.84rem; font-weight:700; color:var(--ink-secondary); margin:10px 0 6px;">What do you see? (Tap)</div>
              <div class="chip-row" id="scan-sign-chips">
                ${window.KS.SYMPTOM_SIGNS.map((s) => `<button type="button" class="pill-btn" data-scan-sign="${s.id}">${s.icon} ${s.label}</button>`).join('')}
              </div>
            </div>
          ` : ''}

          <div class="field" style="margin-top:14px;">
            <label for="scan-question">Your Question (Optional — speak using mic or type)</label>
            <textarea id="scan-question" rows="2" placeholder="${activeMode === 'bottle' ? 'e.g. Monocrotophos / Endosulfan / Neem oil…' : 'e.g. Why are my wheat leaves turning yellow?'}"></textarea>
          </div>

          <div style="display:flex; gap:10px; margin-top:14px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="scan-analyze-btn" data-mode="${activeMode}">🔍 Check Now</button>
            <button class="btn btn-outline" data-action="nav" data-view="legal" data-subtab="pesticides">🧪 Banned Pesticide List</button>
          </div>
        </div>

        <div class="card" id="scan-result-card">
          <div class="card-head">
            <h2 class="card-title">2. Result & Safe Next Steps</h2>
            <span class="status-badge neutral">Waiting</span>
          </div>
          <p style="color:var(--ink-secondary); font-size:0.92rem;">Tap the <strong>symptom chips</strong> (no reading/typing needed!) or upload a photo and click <strong>Check Now</strong>. Every result includes a confidence check, organic first step, and 🔊 Voice Answer.</p>
          <ul class="checklist" style="margin-top:12px;">
            <li>🟢 <strong>Clear Daylight Photo:</strong> Hold phone steady 15–20 cm from subject.</li>
            <li>🟡 <strong>Confidence &lt;80%:</strong> Guidance only — don't buy costly sprays blindly.</li>
            <li>🔴 <strong>Blurry / Dark Photo:</strong> App asks you to retake instead of guessing.</li>
          </ul>
        </div>
      </div>
    </div>
  `;
};
