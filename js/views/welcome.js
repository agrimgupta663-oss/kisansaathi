/* KisanSaathi — Photorealistic 2D Golden-Hour Welcome Screen (First Visit + Replayable) */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderWelcome = function () {
  const { prefs } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const langPills = ['hi', 'en', 'mr', 'pa', 'bn', 'ta', 'te', 'gu', 'kn'];

  const stateOptions = window.KS.STATES.map(
    (s) => `<option value="${s.id}" ${s.id === prefs.stateId ? 'selected' : ''}>${s.name}</option>`
  ).join('');

  return `
    <section class="welcome-screen" aria-label="Welcome to KisanSaathi">
      <div class="welcome-bg-wrap" aria-hidden="true">
        <img src="assets/images/welcome-farm.jpg" alt="" class="welcome-bg-img" />
        <div class="welcome-scrim"></div>
      </div>

      <div class="welcome-top-row">
        <div class="welcome-brand">
          <span class="brand-mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22V12"/>
              <path d="M12 12C12 7 7 4 3 4c0 5 3 8 9 8Z"/>
              <path d="M12 12c0-5 5-8 9-8 0 5-3 8-9 8Z"/>
            </svg>
          </span>
          <span>${t('brand')}</span>
        </div>

        <div class="welcome-lang-row" role="group" aria-label="Choose language">
          ${langPills
            .map((code) => {
              const info = window.KS.LANGUAGES.find((l) => l.code === code);
              return `<button class="welcome-lang-btn ${prefs.lang === code ? 'active' : ''}" data-action="set-lang" data-lang="${code}">${info.label}</button>`;
            })
            .join('')}
        </div>
      </div>

      <div class="welcome-content">
        <div class="welcome-badge welcome-stagger-1">🌾 ${t('welcomeBadge')}</div>
        <h1 class="welcome-title welcome-stagger-2">${t('welcomeTitle')}</h1>
        <p class="welcome-sub welcome-stagger-3">${t('welcomeSub')}</p>

        <div class="welcome-controls welcome-stagger-4">
          <label class="welcome-state-wrap">
            <span aria-hidden="true">📍</span>
            <span class="sr-only">Select State or UT</span>
            <select class="welcome-state-select" data-action="set-state" aria-label="Select State or Union Territory">
              ${stateOptions}
            </select>
          </label>

          <button class="btn-welcome-primary" data-action="enter-site">
            <span>${t('enterSite')}</span>
            <span aria-hidden="true">→</span>
          </button>

          <button class="btn-welcome-voice" data-action="enter-with-voice">
            <span aria-hidden="true">🎤</span>
            <span>${t('speakStart')}</span>
          </button>

          <button class="welcome-listen-btn" data-action="listen-greeting">
            <span aria-hidden="true">🔊</span>
            <span>${t('listenGreeting')}</span>
          </button>
        </div>

        <div class="welcome-footnote welcome-stagger-4">
          <span>📞 ${t('welcomeFoot1')}</span>
          <span>🛡️ ${t('welcomeFoot2')}</span>
          <span>⚡ ${t('welcomeFoot3')}</span>
        </div>
      </div>
    </section>
  `;
};
