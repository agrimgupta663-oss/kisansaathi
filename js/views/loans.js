/* KisanSaathi — Module 4: Pre-Sowing Profit, -30% Stress Test, Safe Loan Gauge & Verified Banking Info */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderLoans = function () {
  const { prefs, route } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const activeTab = route.subtab || 'calc';
  const crop = window.KS.CROPS.find((c) => c.id === (route.cropId || prefs.lastCrop)) || window.KS.CROPS[0];
  const acres = prefs.landAcres || 2;
  const defCost = Math.round(crop.typicalCostPerAcre * acres);
  const defYield = Math.round(crop.yieldQPerAcre * acres);
  const defPrice = window.KS.MSP_BENCHMARKS[crop.id]?.msp || 2585;
  const defLoan = Math.round(defCost * 0.65);

  const res = window.KS.Calc.calcLoanSafety({
    totalCost: defCost,
    expectedYieldQtl: defYield,
    expectedPricePerQtl: defPrice,
    loanAmount: defLoan,
    sahukarRatePct: 36,
    months: 6
  });

  const tabs = [
    { id: 'calc', label: '🧮 Loan & Debt-Trap Gauge' },
    { id: 'banking', label: '🏦 Verified Banking & KCC Info' }
  ];

  let content = '';
  if (activeTab === 'calc') {
    const speakLoan = `Loan risk status is ${res.risk}. Safe max loan under 30 percent drop is about ${res.safeMaxLoan} rupees. Choosing KCC at 4 percent instead of 36 percent moneylender saves about ${res.interestSaved} rupees in 6 months.`;
    content = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Before Borrowing — Check Profit, Worst-Case (-30%) & Debt Trap Risk</h2>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a class="pill-btn" href="${window.KS.Calc.buildWhatsAppShareUrl(`KisanSaathi Loan Check (${crop.name}, ${acres} acres): Risk=${res.risk.toUpperCase()}. Safe max loan (-30% drop): ${window.KS.Calc.formatINR(res.safeMaxLoan)}. KCC 4%* saves ${window.KS.Calc.formatINR(res.interestSaved)} vs 36% sahukar.`)}" target="_blank" rel="noopener">📲 Share WhatsApp</a>
            <button class="listen-btn" data-action="speak-text" data-text="${speakLoan.replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
          </div>
        </div>
        <div class="grid-3">
          <div class="field"><label for="ln-cost">Total Season Cost (Seeds+Fert+Labor+Diesel ₹)</label><input id="ln-cost" type="number" min="0" step="500" value="${defCost}" data-loan-calc /></div>
          <div class="field"><label for="ln-yield">Expected Total Yield (Quintals)</label><input id="ln-yield" type="number" min="0" step="1" value="${defYield}" data-loan-calc /></div>
          <div class="field"><label for="ln-price">Expected Sale Price (₹ / qtl)</label><input id="ln-price" type="number" min="0" step="50" value="${defPrice}" data-loan-calc /></div>
          <div class="field"><label for="ln-amount">Loan You Plan to Take (₹)</label><input id="ln-amount" type="number" min="0" step="1000" value="${defLoan}" data-loan-calc /></div>
          <div class="field"><label for="ln-sahukar">Local Moneylender Rate (% per year)</label><input id="ln-sahukar" type="number" min="6" max="120" step="1" value="36" data-loan-calc /></div>
          <div class="field"><label for="ln-months">Loan Duration (Months)</label><input id="ln-months" type="number" min="1" max="36" step="1" value="6" data-loan-calc /></div>
        </div>
      </div>

      <div class="grid-2" style="margin-top:16px;">
        <div class="card">
          <h2 class="card-title" style="text-align:center;">Debt-Trap Safety Gauge</h2>
          <div class="gauge-wrap">
            <svg width="220" height="126" viewBox="0 0 220 126" aria-label="Loan safety gauge">
              <path d="M 22 108 A 88 88 0 0 1 78 26" fill="none" stroke="#1f7a3f" stroke-width="18" stroke-linecap="round"/>
              <path d="M 83 24 A 88 88 0 0 1 137 24" fill="none" stroke="#e09212" stroke-width="18" stroke-linecap="round"/>
              <path d="M 142 26 A 88 88 0 0 1 198 108" fill="none" stroke="#c43c2c" stroke-width="18" stroke-linecap="round"/>
              <g id="loan-needle" class="gauge-needle" style="transform: rotate(${res.gaugeAngle}deg);">
                <line x1="110" y1="108" x2="110" y2="32" stroke="#1a241d" stroke-width="4" stroke-linecap="round"/>
                <circle cx="110" cy="108" r="9" fill="#1a241d"/>
              </g>
            </svg>
            <span id="loan-risk-badge" class="status-badge ${res.risk}" style="font-size:1rem; padding:6px 18px;">
              ${res.risk === 'safe' ? '🟢 SAFE ZONE' : res.risk === 'caution' ? '🟡 CAUTION — TIGHT MARGIN' : '🔴 HIGH DEBT-TRAP RISK'}
            </span>
            <p id="loan-safe-max" style="margin:10px 0 0; font-size:0.9rem; color:var(--ink-secondary);">
              Recommended Safe Max Loan (covers −30% drop): <strong>${window.KS.Calc.formatINR(res.safeMaxLoan)}</strong>
            </p>
          </div>
        </div>

        <div class="card">
          <h2 class="card-title" style="margin-bottom:12px;">Normal vs. −30% Worst-Case Reality</h2>
          <div class="grid-2" style="gap:10px;">
            <div class="stat-box" style="background:var(--surface-green);">
              <div class="stat-label">Normal Profit</div>
              <div class="stat-value" id="loan-normal-profit" style="font-size:1.25rem;">${window.KS.Calc.formatINR(res.normalNetProfit)}</div>
            </div>
            <div class="stat-box" style="background:${res.shockNetProfit >= 0 ? 'var(--surface-amber)' : 'var(--surface-red)'};">
              <div class="stat-label">If Rain/Price −30%</div>
              <div class="stat-value" id="loan-shock-profit" style="font-size:1.25rem; color:${res.shockNetProfit >= 0 ? 'var(--caution)' : 'var(--danger)'};">${window.KS.Calc.formatINR(res.shockNetProfit)}</div>
            </div>
          </div>

          <div class="stat-box" style="margin-top:12px;">
            <div class="stat-label">Break-Even Price Needed</div>
            <div id="loan-breakeven" style="font-size:1.1rem; font-weight:800; color:var(--ink);">${window.KS.Calc.formatINR(res.breakEvenPrice)} / quintal</div>
          </div>

          <div class="stat-box" style="margin-top:12px; background:var(--surface-green); border-color:#b5dec0;">
            <div class="stat-label">KCC (4%*) vs. Local Moneylender</div>
            <div id="loan-kcc-compare" style="font-size:0.94rem; margin-top:4px;">
              KCC interest: <strong>${window.KS.Calc.formatINR(res.kccInterest)}</strong> vs Sahukar: <strong style="color:var(--danger);">${window.KS.Calc.formatINR(res.sahukarInterest)}</strong><br/>
              <strong>You SAVE ${window.KS.Calc.formatINR(res.interestSaved)}!</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    content = `
      <div class="danger-banner">
        <span>🛡️</span>
        <div><strong>Zero-Credential Safety Rule:</strong> KisanSaathi <strong>NEVER</strong> asks for or stores your bank account number, Aadhaar, UPI PIN, ATM CVV, or OTP. Never give OTP to anyone calling about KCC or PM-KISAN!</div>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px;">Where to Get Safe Farm Loans (Official Banking Comparison)</h2>
        <div class="grid-2">
          ${window.KS.BANK_SAFETY_INFO.map(
            (b) => `
            <div class="stat-box">
              <strong style="font-size:1rem; color:var(--brand-dark);">${b.name}</strong>
              <p style="margin:6px 0; font-size:0.88rem;">${b.rateNote}</p>
              <div style="font-size:0.82rem; color:var(--ink-muted);">💡 ${b.tip}</div>
            </div>`
          ).join('')}
        </div>
        <p style="font-size:0.8rem; color:var(--ink-muted); margin-top:12px;">*Under the Modified Interest Subvention Scheme (MISS), short-term KCC loans carry 7% nominal interest minus 3% Prompt Repayment Incentive = 4% effective p.a. on timely repayment within eligible limits (collateral-free up to ₹2L). Always confirm latest RBI/bank circular.</p>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:10px;">Grievance & Fraud Protection</h2>
        <ul class="checklist">
          <li><strong>Bank not resolving KCC/subsidy issue after 30 days?</strong> File FREE complaint at <a href="https://cms.rbi.org.in" target="_blank" rel="noopener">RBI Integrated Ombudsman (cms.rbi.org.in)</a>.</li>
          <li><strong>Harassed by illegal instant loan apps or OTP scam?</strong> Immediately dial <a href="tel:1930"><strong>1930</strong></a> (National Cybercrime Helpline) and visit <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a>.</li>
          <li><strong>Crop loss during loan season?</strong> Always carry <strong>PMFBY crop insurance</strong> (<a href="tel:14447">14447</a>) so one storm never traps your family in debt!</li>
        </ul>
      </div>
    `;
  }

  return `
    <div class="anim-view">
      <div class="view-header">
        <div class="view-title-group">
          <div class="view-icon-badge"><img src="assets/images/tile-loan.jpg" alt="" /></div>
          <div>
            <h1 class="view-title">${t('tiles.loans.title')}</h1>
            <p class="view-subtitle">Protect your family from high-interest debt traps & fake loan apps</p>
          </div>
        </div>
      </div>

      <div class="subtabs">
        ${tabs.map((tb) => `<button class="subtab-btn ${activeTab === tb.id ? 'active' : ''}" data-action="nav" data-view="loans" data-subtab="${tb.id}">${tb.label}</button>`).join('')}
      </div>

      ${content}
    </div>
  `;
};
