// Pure sums, shared by the pages (browser) and by build.js / test.js (Node).
(function (root) {
  // Nigeria Tax Act 2025 bands, in force from January 2026. Yearly naira. CHECK HERE FIRST if the law changes.
  const BANDS = [[800000, 0], [2200000, 15], [9000000, 18], [13000000, 21], [25000000, 23], [Infinity, 25]];
  const MIN_WAGE_YEAR = 70000 * 12, RENT_RATE = 0.2, RENT_CAP = 500000;
  const up = v => Math.max(0, v);

  function paye(i) {
    const gross = i.period === 'year' ? i.gross : i.gross * 12;
    const pension = i.pension ? gross * i.bht / 100 * 0.08 : 0;
    const nhf = i.nhf ? gross * i.basic / 100 * 0.025 : 0;
    const relief = Math.min(i.rent * RENT_RATE, RENT_CAP);
    const exempt = gross <= MIN_WAGE_YEAR;
    const taxable = exempt ? 0 : up(gross - pension - nhf - i.other - relief);
    let left = taxable, tax = 0;
    const bands = BANDS.map(([size, rate]) => {
      const part = Math.min(left, size), t = part * rate / 100;
      left -= part; tax += t;
      return { size, rate, part, tax: t };
    });
    return { gross, pension, nhf, relief, taxable, tax, bands, exempt, net: gross - pension - nhf - i.other - tax };
  }
  function rent(i) {
    const base = i.rent * i.years;
    const agency = i.rent * i.agency / 100, legal = i.rent * i.legal / 100;
    const total = base + agency + legal + i.caution + i.service;
    const need = up(total - i.saved);
    return { base, agency, legal, total, need, monthly: need / Math.max(1, i.months), renewal: i.rent + i.service };
  }
  function loan(i) {
    const n = Math.max(1, Math.round(i.months)), r = (i.per === 'year' ? i.rate / 12 : i.rate) / 100;
    const reducing = r ? i.amount * r / (1 - Math.pow(1 + r, -n)) : i.amount / n;
    const flat = i.amount / n + i.amount * r;
    const pay = i.method === 'flat' ? flat : reducing, rows = [];
    let bal = i.amount;
    for (let k = 1; k <= n && k <= 360; k++) {
      const int = i.method === 'flat' ? i.amount * r : bal * r;
      bal = up(bal - (pay - int));
      rows.push({ k, int, principal: pay - int, bal: bal < 0.5 ? 0 : bal });
    }
    return { pay, reducing, flat, total: pay * n, interest: pay * n - i.amount, fees: i.amount * i.fee / 100, rows };
  }
  function duty(i) {
    const fob = i.fob * i.fx, cif = (i.fob + i.freight + i.insurance) * i.fx;
    const duty = cif * i.duty / 100, levy = cif * i.levy / 100;
    const surcharge = duty * i.surcharge / 100, ciss = fob * i.ciss / 100, etls = cif * i.etls / 100;
    const vat = (cif + duty + levy + surcharge + ciss + etls) * i.vat / 100;
    const total = duty + levy + surcharge + ciss + etls + vat;
    return { cif, duty, levy, surcharge, ciss, etls, vat, total, landed: cif + total };
  }
  function rate(i) {
    const need = (i.income + i.costs) / (1 - Math.min(i.tax, 90) / 100);
    const weeks = up(52 - i.off), hours = weeks * i.hours * i.billable / 100;
    const hourly = hours ? need / hours : 0;
    return { need, weeks, hours, hourly, daily: weeks && i.days ? need / (weeks * i.days * i.billable / 100) : 0, monthly: need / 12 };
  }
  function invoice(i) {
    const sub = i.rows.reduce((s, r) => s + r.qty * r.price, 0);
    const off = sub * Math.min(i.discount, 100) / 100, vat = (sub - off) * i.vat / 100;
    return { sub, off, vat, total: sub - off + vat, due: up(sub - off + vat - i.paid) };
  }
  const POINTS = { 5: { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 }, 4: { A: 4, B: 3, C: 2, D: 1, E: 0, F: 0 } };
  function cgpa(i) {
    let units = 0, pts = 0;
    for (const r of i.rows) { units += r.units; pts += r.units * POINTS[i.scale][r.grade]; }
    const all = units + i.prevUnits, cum = pts + i.prev * i.prevUnits;
    const c = all ? cum / all : 0;
    const cut = +i.scale === 5 ? [[4.5, 'First class'], [3.5, 'Second class upper'], [2.4, 'Second class lower'], [1.5, 'Third class'], [1, 'Pass']]
      : [[3.5, 'First class'], [3, 'Second class upper'], [2, 'Second class lower'], [1, 'Third class']];
    const x = Math.round(c * 100) / 100;
    return { units, pts, gpa: units ? pts / units : 0, cgpa: c, all, cls: (cut.find(k => x >= k[0]) || [0, 'Below the pass mark'])[1] };
  }
  function jamb(i) {
    const j = Math.min(i.jamb, 400) / 400 * i.wj, p = i.postMax ? Math.min(i.post / i.postMax, 1) * i.wp : 0;
    const o = i.oMax ? Math.min(i.o / i.oMax, 1) * i.wo : 0;
    return { j, p, o, total: j + p + o, weights: i.wj + i.wp + i.wo };
  }
  const api = { paye, rent, loan, duty, rate, invoice, cgpa, jamb };
  if (typeof module !== 'undefined') module.exports = api; else root.Calc = api;
})(this);
