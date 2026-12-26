/* KisanSaathi — Pure, Unit-Tested Financial, Mandi & Unit Calculators */
window.KS = window.KS || {};

window.KS.Calc = {
  /**
   * Computes actual take-home net profit for selling `quantityQtl` at a mandi.
   * Transport uses round-trip distance (distanceKm * 2 * ratePerKm).
   */
  calcMandiNetProfit({ pricePerQtl, quantityQtl, distanceKm, ratePerKm = 18, loadingPerQtl = 0, commissionPct = 0 }) {
    const qty = Math.max(0, Number(quantityQtl) || 0);
    const price = Math.max(0, Number(pricePerQtl) || 0);
    const dist = Math.max(0, Number(distanceKm) || 0);
    const rate = Math.max(0, Number(ratePerKm) || 0);
    const loading = Math.max(0, Number(loadingPerQtl) || 0) * qty;
    const gross = price * qty;
    const commission = gross * (Math.max(0, Number(commissionPct) || 0) / 100);
    const transport = dist * 2 * rate;
    const netTotal = gross - transport - loading - commission;
    const netPerQtl = qty > 0 ? netTotal / qty : 0;
    return {
      gross: Math.round(gross),
      transport: Math.round(transport),
      loading: Math.round(loading),
      commission: Math.round(commission),
      netTotal: Math.round(netTotal),
      netPerQtl: Math.round(netPerQtl)
    };
  },

  /**
   * Ranks mandis highest-to-lowest by actual net take-home profit.
   */
  rankMandis(mandis, quantityQtl, ratePerKm = 18, commissionPct = 0) {
    return mandis
      .map((m) => ({
        ...m,
        calc: this.calcMandiNetProfit({
          pricePerQtl: m.pricePerQtl,
          quantityQtl,
          distanceKm: m.distanceKm,
          ratePerKm,
          loadingPerQtl: m.loadingPerQtl || 0,
          commissionPct
        })
      }))
      .sort((a, b) => b.calc.netTotal - a.calc.netTotal);
  },

  /**
   * Pre-sowing profit, -30% stress test, safe loan ratio, & KCC (4%*) vs moneylender comparison.
   */
  calcLoanSafety({
    totalCost = 0,
    expectedYieldQtl = 0,
    expectedPricePerQtl = 0,
    loanAmount = 0,
    kccRatePct = 4,
    sahukarRatePct = 36,
    months = 6,
    shockPct = 30
  }) {
    const cost = Math.max(0, Number(totalCost) || 0);
    const yld = Math.max(0, Number(expectedYieldQtl) || 0);
    const price = Math.max(0, Number(expectedPricePerQtl) || 0);
    const loan = Math.max(0, Number(loanAmount) || 0);
    const m = Math.max(1, Number(months) || 6);
    const shockFactor = 1 - Math.min(90, Math.max(0, Number(shockPct) || 30)) / 100;

    const normalRevenue = yld * price;
    const shockRevenue = normalRevenue * shockFactor;

    const kccInterest = loan * (kccRatePct / 100) * (m / 12);
    const sahukarInterest = loan * (sahukarRatePct / 100) * (m / 12);
    const interestSaved = Math.max(0, sahukarInterest - kccInterest);

    const kccRepay = loan + kccInterest;
    const sahukarRepay = loan + sahukarInterest;

    const normalNetProfit = normalRevenue - cost - kccInterest;
    const shockNetProfit = shockRevenue - cost - kccInterest;

    // Debt-to-revenue and worst-case coverage checks
    const breakEvenPrice = yld > 0 ? (cost + kccInterest) / yld : 0;
    const safeMaxLoan = Math.max(0, Math.round(shockRevenue * 0.5));

    let risk = 'safe';
    let gaugeAngle = -58; // degrees (-75 left green -> +75 right red)
    if (loan === 0) {
      risk = 'safe';
      gaugeAngle = -68;
    } else if (shockNetProfit >= 0 && loan <= safeMaxLoan) {
      risk = 'safe';
      gaugeAngle = -48;
    } else if (normalNetProfit >= 0 && loan <= normalRevenue * 0.65) {
      risk = 'caution';
      gaugeAngle = 0;
    } else {
      risk = 'danger';
      gaugeAngle = 56;
    }

    return {
      normalRevenue: Math.round(normalRevenue),
      shockRevenue: Math.round(shockRevenue),
      normalNetProfit: Math.round(normalNetProfit),
      shockNetProfit: Math.round(shockNetProfit),
      kccInterest: Math.round(kccInterest),
      sahukarInterest: Math.round(sahukarInterest),
      interestSaved: Math.round(interestSaved),
      kccRepay: Math.round(kccRepay),
      sahukarRepay: Math.round(sahukarRepay),
      breakEvenPrice: Math.round(breakEvenPrice),
      safeMaxLoan,
      risk,
      gaugeAngle
    };
  },

  /**
   * State-aware land unit conversion anchored in Acres.
   */
  convertLand(value, fromUnit, state) {
    const val = Math.max(0, Number(value) || 0);
    const perAcre = state && state.unitsPerAcre ? state.unitsPerAcre : 1;
    let acres = val;
    if (fromUnit === 'hectare') acres = val * 2.47105;
    else if (fromUnit === 'local') acres = val / perAcre;
    else if (fromUnit === 'sqft') acres = val / 43560;
    else if (fromUnit === 'sqyd') acres = val / 4840;

    return {
      acre: +(acres).toFixed(3),
      hectare: +(acres / 2.47105).toFixed(3),
      local: +(acres * perAcre).toFixed(3),
      sqft: Math.round(acres * 43560),
      sqyd: Math.round(acres * 4840),
      sqm: Math.round(acres * 4046.86)
    };
  },

  /**
   * Weight converter: kg, mann (40 kg standard), quintal (100 kg), tonne (1000 kg)
   */
  convertWeight(value, fromUnit) {
    const val = Math.max(0, Number(value) || 0);
    let kg = val;
    if (fromUnit === 'mann') kg = val * 40;
    else if (fromUnit === 'quintal') kg = val * 100;
    else if (fromUnit === 'tonne') kg = val * 1000;
    return {
      kg: +kg.toFixed(2),
      mann: +(kg / 40).toFixed(2),
      quintal: +(kg / 100).toFixed(3),
      tonne: +(kg / 1000).toFixed(4)
    };
  },

  /**
   * PM-KUSUM Solar Pump vs. Diesel Pump savings calculator (illustrative estimate).
   */
  calcSolarSavings({ pumpHp = 5, monthlyDieselCost = 4500, subsidyPct = 60, systemCost = 260000 }) {
    const dieselAnnual = Math.max(0, Number(monthlyDieselCost) || 0) * 12;
    const sub = Math.min(90, Math.max(0, Number(subsidyPct) || 0));
    const netCost = Math.round(Math.max(0, Number(systemCost) || 0) * (1 - sub / 100));
    const paybackYears = dieselAnnual > 0 ? +(netCost / dieselAnnual).toFixed(1) : 0;
    const tenYearSaving = Math.round(dieselAnnual * 10 - netCost);
    return {
      pumpHp: Number(pumpHp) || 5,
      dieselAnnual: Math.round(dieselAnnual),
      netFarmerCost: netCost,
      paybackYears,
      tenYearSaving
    };
  },

  /** Zero-cost WhatsApp quick-share link builder (no API needed!) */
  buildWhatsAppShareUrl(text) {
    return `https://wa.me/?text=${encodeURIComponent(String(text || ''))}`;
  },

  formatINR(num) {
    const n = Math.round(Number(num) || 0);
    return (n < 0 ? '-' : '') + '₹' + Math.abs(n).toLocaleString('en-IN');
  }
};
