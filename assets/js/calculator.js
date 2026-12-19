(function () {
  window.calculateLoan = function () {
    const price = Number(document.getElementById('loanPrice')?.value || 46500);
    const downPct = Number(document.getElementById('loanDown')?.value || 25);
    const months = Number(document.getElementById('loanMonths')?.value || 36);
    const r = 0.14 / 12;
    const down = price * (downPct / 100);
    const principal = Math.max(0, price - down);
    const monthly = r > 0 ? (principal * r) / (1 - Math.pow(1 + r, -months)) : principal / months;
    const mEl = document.getElementById('monthlyPayment');
    const dEl = document.getElementById('downPaymentOut');
    const tEl = document.getElementById('totalOut');
    if (mEl) mEl.textContent = `$${Math.round(monthly).toLocaleString()} / oy`;
    if (dEl) dEl.textContent = `$${Math.round(down).toLocaleString()}`;
    if (tEl) tEl.textContent = `$${Math.round(down + monthly * months).toLocaleString()}`;
  };
  document.addEventListener('DOMContentLoaded', () => window.calculateLoan());
})();
