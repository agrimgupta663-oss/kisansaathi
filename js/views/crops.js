/* KisanSaathi Phase 2 — Crops Module: Advisor, Multi-Plot Journal, 7-Day Weather, Calendar, Sustainable, Seed, Units & Allied */
window.KS = window.KS || {};
window.KS.Views = window.KS.Views || {};

window.KS.Views.renderCrops = function () {
  const { prefs, route, weather } = window.KS.Store;
  const t = (k) => window.KS.t(prefs.lang, k);
  const st = window.KS.getStateById(prefs.stateId);
  const districts = window.KS.getDistrictsForState ? window.KS.getDistrictsForState(prefs.stateId) : [];
  const activeTab = route.subtab || 'advisor';
  const selectedCrop = window.KS.CROPS.find((c) => c.id === (route.cropId || prefs.lastCrop)) || window.KS.CROPS[0];

  const tabs = [
    { id: 'advisor', label: '🌾 Crop Picker' },
    { id: 'journal', label: '📓 My Plots & Journal' },
    { id: 'weather', label: '🌦️ 7-Day Weather' },
    { id: 'calendar', label: '📅 Calendar' },
    { id: 'sustainable', label: '🌿 Organic & Intercrop' },
    { id: 'seed', label: '🧪 Seed Test' },
    { id: 'units', label: '📏 Units' },
    { id: 'allied', label: '🥛 Extra Income' }
  ];

  let bodyHtml = '';

  if (activeTab === 'journal') {
    const plots = window.KS.Journal ? window.KS.Journal.plots : [];
    const todayIso = new Date().toISOString().slice(0, 10);
    const backendTag = window.KS.Journal ? window.KS.Journal.backend : 'local';

    bodyHtml = `
      <div class="info-banner">
        <span>💾</span>
        <div><strong>Offline Farm Journal (${backendTag}):</strong> Save multiple plots, track exact crop day & overdue reminders, and record real expenses/sales. Stored <strong>only on your device</strong> (no cloud account or bank data needed).</div>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px;">➕ Add a New Field / Plot</h2>
        <form id="add-plot-form" class="grid-3">
          <div class="field">
            <label for="plot-name">Plot Name</label>
            <input id="plot-name" type="text" placeholder="e.g. North Field / घर के पीछे" required />
          </div>
          <div class="field">
            <label for="plot-crop">Crop</label>
            <select id="plot-crop">
              ${window.KS.CROPS.map((c) => `<option value="${c.id}" ${c.id === selectedCrop.id ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="plot-acres">Area (Acres)</label>
            <input id="plot-acres" type="number" min="0.1" step="0.1" value="${prefs.landAcres || 2}" required />
          </div>
          <div class="field">
            <label for="plot-sown">Sowing Date</label>
            <input id="plot-sown" type="date" value="${todayIso}" required />
          </div>
          <div style="display:flex; align-items:flex-end;">
            <button type="submit" class="btn btn-primary" style="width:100%;">Save Plot</button>
          </div>
        </form>
      </div>

      ${plots.length === 0
        ? `<div class="card" style="text-align:center; padding:32px 20px;">
             <div style="font-size:2.4rem; margin-bottom:6px;">🌱</div>
             <h3 style="margin:0 0 6px; color:var(--brand-dark);">No plots saved yet!</h3>
             <p style="margin:0; color:var(--ink-secondary); font-size:0.92rem;">Add your first field above to get automatic Day-by-Day reminders and profit/expense tracking.</p>
           </div>`
        : plots.map((plot) => {
            const crop = window.KS.CROPS.find((c) => c.id === plot.cropId) || window.KS.CROPS[0];
            const rem = window.KS.JournalCalc.getPlotReminders(plot, crop);
            const money = window.KS.JournalCalc.summarizePlotMoney(plot);
            const conv = window.KS.Calc.convertLand(plot.acres, 'acre', st);
            const alertTxt = rem.overdue.length
              ? `🔴 ${rem.overdue.length} Overdue`
              : rem.dueSoon.length
              ? `🟡 ${rem.dueSoon.length} Due Soon`
              : '🟢 On Track';
            const speakPlot = `${plot.name}. ${crop.name}. Day ${rem.cropDay}. ${rem.overdue.length} overdue tasks. Net logged balance ${money.net} rupees.`;
            return `
              <div class="card">
                <div class="card-head">
                  <div>
                    <h2 class="card-title">${plot.name} — ${crop.name}</h2>
                    <div style="font-size:0.84rem; color:var(--ink-secondary);">Sown: ${plot.sowingDate} • <strong>Day ${rem.cropDay}</strong> / ${crop.durationDays} • ${plot.acres} Acre (~${conv.local} ${st.unit})</div>
                  </div>
                  <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                    <span class="status-badge ${rem.overdue.length ? 'danger' : rem.dueSoon.length ? 'caution' : 'safe'}">${alertTxt}</span>
                    <button class="listen-btn icon-only" data-action="speak-text" data-text="${speakPlot.replace(/"/g, '&quot;')}">🔊</button>
                    <button class="pill-btn" data-action="delete-plot" data-plot-id="${plot.id}" style="color:var(--danger);">🗑️ Delete</button>
                  </div>
                </div>

                <div class="bar-track" style="height:12px; margin-bottom:14px;">
                  <div class="bar-fill best" style="width:${rem.progressPct}%;"></div>
                </div>

                <div class="grid-2">
                  <div>
                    <strong style="font-size:0.9rem; color:var(--brand-dark);">Calendar Tasks (${rem.doneCount}/${rem.totalCount} done)</strong>
                    <ul class="checklist" style="margin-top:8px;">
                      ${crop.calendar.map((step, idx) => {
                        const isDone = (plot.doneSteps || []).includes(idx);
                        const dayNum = window.KS.JournalCalc.parseDayNumber(step.day);
                        const isOver = !isDone && rem.cropDay > dayNum + 3;
                        return `
                          <li style="justify-content:space-between; align-items:center; background:${isDone ? 'var(--surface-green)' : isOver ? 'var(--surface-red)' : 'var(--bg-canvas)'};">
                            <label style="display:flex; gap:8px; align-items:flex-start; cursor:pointer; flex:1;">
                              <input type="checkbox" ${isDone ? 'checked' : ''} data-action="toggle-plot-step" data-plot-id="${plot.id}" data-step-idx="${idx}" style="margin-top:3px; width:18px; height:18px;" />
                              <span style="${isDone ? 'text-decoration:line-through; color:var(--ink-muted);' : ''}"><strong>${step.day}:</strong> ${step.title}</span>
                            </label>
                            ${isOver ? '<span class="status-badge danger" style="font-size:0.7rem; padding:2px 7px;">Late</span>' : ''}
                          </li>`;
                      }).join('')}
                    </ul>
                  </div>

                  <div>
                    <div class="grid-3" style="gap:8px; margin-bottom:10px;">
                      <div class="stat-box" style="padding:10px;"><div class="stat-label">Spent</div><div style="font-weight:800; color:var(--danger);">${window.KS.Calc.formatINR(money.expense)}</div></div>
                      <div class="stat-box" style="padding:10px;"><div class="stat-label">Earned</div><div style="font-weight:800; color:var(--safe);">${window.KS.Calc.formatINR(money.income)}</div></div>
                      <div class="stat-box" style="padding:10px;"><div class="stat-label">Net</div><div style="font-weight:800; color:${money.net >= 0 ? 'var(--brand-dark)' : 'var(--danger)'};">${window.KS.Calc.formatINR(money.net)}</div></div>
                    </div>

                    <form class="plot-entry-form" data-plot-id="${plot.id}" style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
                      <select name="type" style="min-height:40px; padding:4px 8px; border-radius:10px; border:1px solid var(--border-strong);">
                        <option value="expense">− Expense</option>
                        <option value="income">+ Income</option>
                      </select>
                      <input name="note" type="text" placeholder="Note (e.g. Seeds/Diesel)" required style="flex:1; min-width:120px; min-height:40px; padding:6px 10px; border-radius:10px; border:1px solid var(--border-strong);" />
                      <input name="amount" type="number" min="1" step="1" placeholder="₹" required style="width:92px; min-height:40px; padding:6px 10px; border-radius:10px; border:1px solid var(--border-strong);" />
                      <button type="submit" class="btn btn-primary" style="min-height:40px; padding:0 14px;">Add</button>
                    </form>

                    ${(plot.entries || []).length > 0
                      ? `<div style="max-height:150px; overflow-y:auto; display:flex; flex-direction:column; gap:4px;">
                           ${plot.entries.slice().reverse().map((en) => `
                             <div style="display:flex; justify-content:space-between; font-size:0.84rem; padding:6px 10px; border-radius:8px; background:var(--bg-canvas); border:1px solid var(--border);">
                               <span>${en.type === 'income' ? '🟢' : '🔴'} ${en.note} <span style="color:var(--ink-muted);">(${en.date})</span></span>
                               <strong>${en.type === 'income' ? '+' : '−'}${window.KS.Calc.formatINR(en.amount)}</strong>
                             </div>`).join('')}
                         </div>`
                      : `<div style="font-size:0.82rem; color:var(--ink-muted);">No expenses or sales logged yet.</div>`}
                  </div>
                </div>
              </div>`;
          }).join('')}`;
  } else if (activeTab === 'weather') {
    const daily = weather?.daily || [];
    const speakW = daily.length
      ? `${weather.locationName} 7 day forecast. ` + daily.map((d) => `${d.dayLabel}: ${d.maxTemp} degrees, rain ${d.rainProb} percent, ${d.label}.`).join(' ')
      : (weather?.adviceEn || 'Weather currently offline.');

    bodyHtml = `
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">🌦️ 7-Day Weather & Spray-Window Forecast</h2>
            <div style="font-size:0.84rem; color:var(--ink-secondary);">Powered by free live Open-Meteo API • Choose nearest farming district for ${st.name}</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <label class="pill-select">
              <span>🏘️</span>
              <select data-action="set-district" aria-label="Select District">
                ${districts.map((d) => `<option value="${d.id}" ${d.id === prefs.districtId ? 'selected' : ''}>${d.name}</option>`).join('')}
              </select>
            </label>
            <button class="listen-btn" data-action="speak-text" data-text="${speakW.replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
          </div>
        </div>

        ${daily.length === 0
          ? `<div class="disclaimer-banner"><span>🌤️</span><div>${weather?.adviceEn || 'Weather data currently unavailable offline — check local clouds & wind before spraying.'}</div></div>`
          : `<div class="weather-7-grid">
               ${daily.map((d) => `
                 <div class="weather-day-card ${d.status}">
                   <div class="wd-day">${d.dayLabel}</div>
                   <div class="wd-emoji">${d.emoji}</div>
                   <div class="wd-temp"><strong>${d.maxTemp}°</strong> <span>/ ${d.minTemp}°</span></div>
                   <div class="bar-track" style="height:8px; margin:6px 0;" title="Rain probability ${d.rainProb}%">
                     <div class="bar-fill ${d.rainProb >= 65 ? 'danger' : d.rainProb >= 35 ? 'warn' : 'best'}" style="width:${Math.max(8, d.rainProb)}%;"></div>
                   </div>
                   <div class="wd-meta">💧 ${d.rainProb}% • 💨 ${d.windMax} km/h</div>
                   <span class="status-badge ${d.status}" style="font-size:0.68rem; padding:2px 7px; margin-top:4px; white-space:normal; text-align:center;">${d.label}</span>
                 </div>`).join('')}
             </div>
             <div class="info-banner" style="margin-top:14px; margin-bottom:0;">
               <span>💡</span>
               <div><strong>Spray Rule:</strong> Spray early morning or cool evening on 🟢 days when rain probability is low (&lt;35%) and wind is calm (&lt;20 km/h) so pesticides don’t wash off or drift onto bees!</div>
             </div>`}
      </div>
    `;
  } else if (activeTab === 'advisor') {
    const recCrops = window.KS.CROPS.filter((c) => st.majorCrops.includes(c.id));
    const others = window.KS.CROPS.filter((c) => !st.majorCrops.includes(c.id));
    const ordered = [...recCrops, ...others];

    const rotationAlert = prefs.lastSeasonCrop === selectedCrop.id
      ? `<div class="danger-banner"><span>⚠️</span><div><strong>Crop Rotation Warning:</strong> You grew ${selectedCrop.name} last season. ${selectedCrop.rotationWarn}</div></div>`
      : `<div class="info-banner"><span>🟢</span><div><strong>Good Rotation Choice!</strong> Previous crop: <em>${prefs.lastSeasonCrop}</em> → Next: <strong>${selectedCrop.name}</strong>. ${selectedCrop.rotationWarn}</div></div>`;

    bodyHtml = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Choose Crop (Top matches for ${st.name} shown first)</h2>
          <div class="field" style="flex-direction:row; align-items:center; gap:8px;">
            <label for="last-season-sel" style="white-space:nowrap;">Last Season Crop:</label>
            <select id="last-season-sel" data-action="set-last-season" style="min-height:40px; padding:4px 10px;">
              ${window.KS.CROPS.map((c) => `<option value="${c.id}" ${prefs.lastSeasonCrop === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="grid-3" style="margin-bottom:16px;">
          ${ordered.map((c) => {
            const isMajor = st.majorCrops.includes(c.id);
            const isSel = c.id === selectedCrop.id;
            return `
              <button class="stat-box" style="text-align:left; cursor:pointer; border-width:2px; border-color:${isSel ? 'var(--brand)' : 'var(--border)'}; background:${isSel ? 'var(--surface-green)' : 'var(--bg-canvas)'};" data-action="select-crop" data-crop="${c.id}">
                <div style="display:flex; justify-content:space-between; gap:6px; align-items:center;">
                  <strong>${c.name}</strong>
                  ${isMajor ? '<span class="status-badge safe" style="font-size:0.7rem; padding:2px 7px;">Top Pick</span>' : ''}
                </div>
                <div style="font-size:0.8rem; color:var(--ink-muted); margin-top:4px;">${c.seasons.join('/').toUpperCase()} • Water: ${c.water} • ${c.durationDays} days</div>
              </button>`;
          }).join('')}
        </div>
        ${rotationAlert}
        <div class="grid-3">
          <div class="stat-box"><div class="stat-label">Seed Needed</div><div class="stat-value" style="font-size:1.1rem;">${selectedCrop.seedKgPerAcre}</div></div>
          <div class="stat-box"><div class="stat-label">Typical Cost / Acre</div><div class="stat-value" style="font-size:1.1rem;">${window.KS.Calc.formatINR(selectedCrop.typicalCostPerAcre)}</div></div>
          <div class="stat-box"><div class="stat-label">Avg. Yield / Acre</div><div class="stat-value" style="font-size:1.1rem;">${selectedCrop.yieldQPerAcre} qtl</div></div>
        </div>
        <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" data-action="nav" data-view="crops" data-subtab="journal" data-crop="${selectedCrop.id}">📓 Start Plot in My Journal</button>
          <button class="btn btn-amber" data-action="nav" data-view="mandi" data-crop="${selectedCrop.id}">⚖️ Check Mandi Profit</button>
          <button class="btn btn-outline" data-action="nav" data-view="loans" data-crop="${selectedCrop.id}">🛡️ Check Loan Risk</button>
        </div>
      </div>
    `;
  } else if (activeTab === 'calendar') {
    const speakCal = selectedCrop.name + '. ' + selectedCrop.calendar.map((s) => `${s.day}: ${s.title}. ${s.detail}`).join(' ');
    bodyHtml = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">📅 ${selectedCrop.name} — Step-by-Step Calendar (${selectedCrop.durationDays} days)</h2>
          <button class="listen-btn" data-action="speak-text" data-text="${speakCal.replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
        </div>
        <ul class="checklist">
          ${selectedCrop.calendar.map((step) => `
            <li style="align-items:center; justify-content:space-between; gap:12px;">
              <div>
                <span class="status-badge safe" style="margin-bottom:6px;">${step.day}</span>
                <div style="font-weight:800; color:var(--brand-dark);">${step.title}</div>
                <div style="color:var(--ink-secondary); font-size:0.9rem;">${step.detail}</div>
              </div>
              <button class="listen-btn icon-only" data-action="speak-text" data-text="${(step.day + '. ' + step.title + '. ' + step.detail).replace(/"/g, '&quot;')}" aria-label="Listen">🔊</button>
            </li>`).join('')}
        </ul>
      </div>
    `;
  } else if (activeTab === 'sustainable') {
    const solar = window.KS.Calc.calcSolarSavings({ pumpHp: 5, monthlyDieselCost: 4500, subsidyPct: 60, systemCost: 260000 });
    bodyHtml = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">🌿 Organic, Intercropping & Spray Safety — ${selectedCrop.name}</h2>
          <button class="listen-btn" data-action="speak-text" data-text="${(selectedCrop.intercrop + ' ' + selectedCrop.organic + ' ' + selectedCrop.spraySafety).replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
        </div>
        <div class="grid-2">
          <div class="stat-box" style="background:var(--surface-green); border-color:#b5dec0;"><div class="stat-label">Multiple Cropping / Intercropping</div><p style="margin:6px 0 0; font-size:0.94rem;">${selectedCrop.intercrop}</p></div>
          <div class="stat-box" style="background:var(--surface-green); border-color:#b5dec0;"><div class="stat-label">Low-Cost Organic / Natural Tips</div><p style="margin:6px 0 0; font-size:0.94rem;">${selectedCrop.organic}</p></div>
        </div>
        <div class="disclaimer-banner" style="margin-top:16px; margin-bottom:0;"><span>🧤</span><div><strong>Spray Safety & Pre-Harvest Waiting Period (PHI):</strong> ${selectedCrop.spraySafety}</div></div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">☀️ PM-KUSUM Solar Pump vs. Diesel Savings Calculator</h2>
          <a class="source-tag" href="https://pmkusum.mnre.gov.in" target="_blank" rel="noopener">PM-KUSUM Portal ↗</a>
        </div>
        <div class="grid-3">
          <div class="field"><label for="sol-diesel">Monthly Diesel Bill (₹)</label><input id="sol-diesel" type="number" min="0" step="500" value="4500" data-solar-calc /></div>
          <div class="field"><label for="sol-cost">Solar Pump System Cost (₹)</label><input id="sol-cost" type="number" min="50000" step="10000" value="260000" data-solar-calc /></div>
          <div class="field"><label for="sol-sub">Govt Subsidy (% — check state slab)</label><input id="sol-sub" type="number" min="0" max="90" step="5" value="60" data-solar-calc /></div>
        </div>
        <div class="grid-3" style="margin-top:14px;">
          <div class="stat-box"><div class="stat-label">Your Net Cost</div><div class="stat-value" id="sol-net" style="font-size:1.2rem;">${window.KS.Calc.formatINR(solar.netFarmerCost)}</div></div>
          <div class="stat-box"><div class="stat-label">Payback Period</div><div class="stat-value" id="sol-payback" style="font-size:1.2rem;">${solar.paybackYears} yrs</div></div>
          <div class="stat-box" style="background:var(--surface-green);"><div class="stat-label">10-Year Est. Savings</div><div class="stat-value" id="sol-10y" style="font-size:1.2rem;">${window.KS.Calc.formatINR(solar.tenYearSaving)}</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">🏅 PGS-India Organic Conversion Checklist</h2>
          <a class="source-tag" href="https://pgsindia-ncof.gov.in" target="_blank" rel="noopener">pgsindia-ncof.gov.in ↗</a>
        </div>
        <ul class="checklist">
          ${window.KS.PGS_ORGANIC_STEPS.map((step, i) => `<li><span class="status-badge safe">${i + 1}</span><span>${step}</span></li>`).join('')}
        </ul>
      </div>
    `;
  } else if (activeTab === 'seed') {
    const speakSeed = window.KS.GERMINATION_TEST.join(' ');
    bodyHtml = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">🧪 5-Step Home Seed Germination Test (Save Your Season!)</h2>
          <button class="listen-btn" data-action="speak-text" data-text="${speakSeed.replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
        </div>
        <ul class="checklist">${window.KS.GERMINATION_TEST.map((step, i) => `<li><span class="status-badge safe">${i + 1}</span><span>${step}</span></li>`).join('')}</ul>
        <div class="info-banner" style="margin-top:14px; margin-bottom:0;"><span>🧾</span><div><strong>Legal Proof (Seeds Act, 1966):</strong> Always keep your sealed packet batch number + GST purchase bill until harvest!</div></div>
      </div>
    `;
  } else if (activeTab === 'units') {
    const val = prefs.landAcres || 2;
    const conv = window.KS.Calc.convertLand(val, 'acre', st);
    const wConv = window.KS.Calc.convertWeight(10, 'quintal');
    bodyHtml = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">📏 State-Aware Land Unit Converter (${st.name})</h2>
          <span class="status-badge caution">${st.unitLabel}</span>
        </div>
        <div class="disclaimer-banner"><span>⚠️</span><div><strong>State Warning:</strong> ${st.unitNote} Always use official <strong>Hectare / Acre</strong> on KCC loan or insurance forms.</div></div>
        <div class="grid-3">
          <div class="field"><label for="unit-val">Enter Land Area</label><input id="unit-val" type="number" min="0" step="0.1" value="${val}" data-unit-calc /></div>
          <div class="field"><label for="unit-from">From Unit</label>
            <select id="unit-from" data-unit-calc>
              <option value="acre" selected>Acre</option><option value="hectare">Hectare</option><option value="local">${st.unitLabel}</option><option value="sqft">Sq Feet</option><option value="sqyd">Sq Yards</option>
            </select>
          </div>
          <div class="stat-box" style="background:var(--surface-green);"><div class="stat-label">${st.name} Local Result</div><div class="stat-value" id="unit-out-local">${conv.local} ${st.unit}</div></div>
        </div>
        <div class="grid-3" style="margin-top:14px;">
          <div class="stat-box"><div class="stat-label">Acres</div><div class="stat-value" id="unit-out-acre">${conv.acre}</div></div>
          <div class="stat-box"><div class="stat-label">Hectares</div><div class="stat-value" id="unit-out-ha">${conv.hectare}</div></div>
          <div class="stat-box"><div class="stat-label">Sq Feet</div><div class="stat-value" id="unit-out-sqft">${conv.sqft.toLocaleString('en-IN')}</div></div>
        </div>
      </div>
      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px;">⚖️ Weight Converter (Kg ↔ Mann ↔ Quintal ↔ Tonne)</h2>
        <div class="grid-3">
          <div class="field"><label for="w-val">Enter Weight</label><input id="w-val" type="number" min="0" step="0.5" value="10" data-weight-calc /></div>
          <div class="field"><label for="w-from">From Unit</label>
            <select id="w-from" data-weight-calc>
              <option value="quintal" selected>Quintal (100 kg)</option><option value="mann">Mann (40 kg standard)</option><option value="kg">Kilogram (kg)</option><option value="tonne">Metric Tonne (1000 kg)</option>
            </select>
          </div>
          <div class="stat-box" style="background:var(--surface-green);"><div class="stat-label">Equivalent</div><div id="w-out-summary" style="font-size:0.98rem; font-weight:800; color:var(--brand-dark); margin-top:4px;">${wConv.kg} kg • ${wConv.mann} mann • ${wConv.tonne} tonne</div></div>
        </div>
      </div>
    `;
  } else if (activeTab === 'allied') {
    bodyHtml = `
      <div class="card">
        <h2 class="card-title" style="margin-bottom:14px;">🥛 Allied / Backup Income (Don't Rely on Just 1 Crop!)</h2>
        <div class="grid-2">
          ${window.KS.ALLIED_INCOME.map((a) => `
            <div class="stat-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong style="font-size:1rem;">${a.icon} ${a.title}</strong>
                <button class="listen-btn icon-only" data-action="speak-text" data-text="${(a.title + '. Startup ' + a.startup + '. ' + a.desc).replace(/"/g, '&quot;')}">🔊</button>
              </div>
              <div class="status-badge safe" style="margin:6px 0;">Typical Start: ${a.startup}</div>
              <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">${a.desc}</p>
            </div>`).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="anim-view">
      <div class="view-header">
        <div class="view-title-group">
          <div class="view-icon-badge"><img src="assets/images/tile-crop.jpg" alt="" /></div>
          <div>
            <h1 class="view-title">${t('tiles.crops.title')}</h1>
            <p class="view-subtitle">${t('tiles.crops.desc')} • ${st.name}</p>
          </div>
        </div>
        <button class="listen-btn" data-action="speak-text" data-text="${(t('tiles.crops.title') + '. ' + selectedCrop.name + '. ' + selectedCrop.intercrop).replace(/"/g, '&quot;')}">🔊 ${t('listen')}</button>
      </div>
      <div class="subtabs">
        ${tabs.map((tb) => `<button class="subtab-btn ${activeTab === tb.id ? 'active' : ''}" data-action="nav" data-view="crops" data-subtab="${tb.id}">${tb.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    </div>
  `;
};
