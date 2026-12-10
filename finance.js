(() => {
  "use strict";

  const price = document.getElementById("cs-fin-price");
  const rate = document.getElementById("cs-fin-rate");
  const down = document.getElementById("cs-fin-down");
  const downOut = document.getElementById("cs-fin-down-out");
  const term = document.getElementById("cs-fin-term");
  const monthlyEl = document.getElementById("cs-fin-monthly");
  const financedEl = document.getElementById("cs-fin-financed");
  const interestEl = document.getElementById("cs-fin-interest");
  const totalEl = document.getElementById("cs-fin-total");
  if (!price || !rate || !down || !term || !monthlyEl) return;

  const money = (value, digits = 0) => new Intl.NumberFormat(window.CS ? window.CS.locale() : "en-IE",
    { style: "currency", currency: "EUR", maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);

  function calculate() {
    const p = Math.max(Number(price.value) || 0, 0);
    const downPct = Number(down.value) || 0;
    const months = Number(term.value) || 1;
    const apr = Math.max(Number(rate.value) || 0, 0);

    downOut.textContent = `${downPct}%`;

    const financed = p * (1 - downPct / 100);
    const r = apr / 100 / 12;
    const monthly = r === 0 ? financed / months : financed * r / (1 - Math.pow(1 + r, -months));
    const total = monthly * months;

    monthlyEl.textContent = p > 0 ? money(monthly, 0) : "—";
    financedEl.textContent = money(financed);
    interestEl.textContent = money(Math.max(total - financed, 0));
    totalEl.textContent = money(total + p * downPct / 100);
  }

  [price, rate, down, term].forEach(el => el.addEventListener("input", calculate));
  term.addEventListener("change", calculate);
  document.addEventListener("cs:languagechange", calculate);

  // Any button with data-finance-price loads that price into the calculator
  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-finance-price]");
    if (!trigger) return;
    price.value = trigger.dataset.financePrice;
    calculate();
  });

  calculate();
})();
