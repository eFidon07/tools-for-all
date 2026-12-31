// Pure sums. No page code in here, so every one can be tested on its own.
import { decimals } from './format';
import { TAX } from './rates';

const atLeast0 = (v: number) => Math.max(0, v);

export interface PayeInput {
  period: string;
  gross: number;
  rent: number;
  pension: boolean;
  nhf: boolean;
  bht: number;
  basic: number;
  insurance: number;
  homeLoan: number;
}
export function paye(i: PayeInput) {
  const gross = i.period === 'year' ? i.gross : i.gross * 12;
  const pension = i.pension ? (gross * i.bht * TAX.pensionRate) / 1e4 : 0;
  const nhf = i.nhf ? (gross * i.basic * TAX.nhfRate) / 1e4 : 0;
  const relief = Math.min((i.rent * TAX.rentReliefRate) / 100, TAX.rentReliefCap);
  const exempt = gross <= TAX.minimumWageMonth * 12;
  const taxable = exempt ? 0 : atLeast0(gross - pension - nhf - i.insurance - i.homeLoan - relief);
  let left = taxable;
  const bands = TAX.bands.map(([size, rate]) => {
    const part = Math.min(left, size);
    left -= part;
    return { size, rate, part, tax: (part * rate) / 100 };
  });
  const tax = bands.reduce((sum, b) => sum + b.tax, 0);
  // Rent and home loan interest lower the tax but are not taken out of the pay itself.
  return { gross, pension, nhf, relief, exempt, taxable, bands, tax, net: gross - pension - nhf - i.insurance - tax };
}

export function rent(i: { rent: number; perYear: number; upfront: number; agency: number; legal: number; deposit: number; moving: number; service: number; saved: number; months: number }) {
  const year = i.rent * i.perYear;
  const base = i.rent * i.upfront;
  const agency = (year * i.agency) / 100;
  const legal = (year * i.legal) / 100;
  const total = base + agency + legal + i.deposit + i.service + i.moving;
  const need = atLeast0(total - i.saved);
  return { base, agency, legal, total, need, monthly: need / i.months, year: year + i.service };
}

/** Finds the monthly rate that makes the repayments worth exactly the cash received. */
function monthlyCost(received: number, pay: number, n: number) {
  if (received <= 0 || pay <= 0) return null;
  if (pay * n <= received) return 0;
  const worth = (r: number) => (pay * (1 - Math.pow(1 + r, -n))) / r;
  let low = 1e-9;
  let high = 1;
  while (worth(high) > received) high *= 2;
  for (let k = 0; k < 100; k++) {
    const mid = (low + high) / 2;
    if (worth(mid) > received) low = mid;
    else high = mid;
  }
  return high;
}

export function loan(i: { amount: number; rate: number; per: string; months: number; method: string; fee: number }) {
  const n = i.months;
  const r = (i.per === 'year' ? i.rate / 12 : i.rate) / 100;
  const reducing = r ? (i.amount * r) / (1 - Math.pow(1 + r, -n)) : i.amount / n;
  const flat = i.amount / n + i.amount * r;
  const pay = i.method === 'flat' ? flat : reducing;
  const fees = (i.amount * i.fee) / 100;
  const schedule: { month: number; interest: number; principal: number; balance: number }[] = [];
  let balance = i.amount;
  for (let month = 1; month <= n; month++) {
    const interest = (i.method === 'flat' ? i.amount : balance) * r;
    balance = atLeast0(balance - (pay - interest));
    schedule.push({ month, interest, principal: pay - interest, balance: balance < 0.5 ? 0 : balance });
  }
  const cost = monthlyCost(i.amount - fees, pay, n);
  return {
    pay, reducing, flat, fees, schedule,
    total: pay * n,
    interest: pay * n - i.amount,
    /** Yearly cost with fees and compounding, in %. Comparable between any two loans. */
    yearlyCost: cost === null ? null : (Math.pow(1 + cost, 12) - 1) * 100,
  };
}

export function duty(i: { fob: number; freight: number; insurance: number; fx: number; duty: number; levy: number; surcharge: number; fobLevy: number; ecowas: number; vat: number }) {
  const fob = i.fob * i.fx;
  const cif = (i.fob + i.freight + i.insurance) * i.fx;
  const duty = (cif * i.duty) / 100;
  const levy = (cif * i.levy) / 100;
  const surcharge = (duty * i.surcharge) / 100;
  const fobLevy = (fob * i.fobLevy) / 100;
  const ecowas = (cif * i.ecowas) / 100;
  const vat = ((cif + duty + levy + surcharge + fobLevy + ecowas) * i.vat) / 100;
  const total = duty + levy + surcharge + fobLevy + ecowas + vat;
  return { cif, duty, levy, surcharge, fobLevy, ecowas, vat, total, landed: cif + total };
}

export function rate(i: { income: number; costs: number; tax: number; hours: number; days: number; billable: number; off: number }) {
  // Tax applies to profit, so business costs are added after the tax step.
  const beforeTax = i.income / (1 - i.tax / 100);
  const need = beforeTax + i.costs;
  const weeks = 52 - i.off;
  const hours = (weeks * i.hours * i.billable) / 100;
  const hourly = need / hours;
  return { need, tax: beforeTax - i.income, weeks, hours, hourly, daily: (hourly * i.hours) / i.days, monthly: need / 12 };
}

export function invoice(i: { rows: { qty: number; price: number }[]; discount: number; tax: number; paid: number; cur: string }) {
  const unit = 10 ** decimals(i.cur);
  const coins = (v: number) => Math.round((v + Number.EPSILON) * unit) / unit;
  const items = i.rows.map((r) => coins(r.qty * r.price));
  const subtotal = coins(items.reduce((a, b) => a + b, 0));
  const discount = coins((subtotal * i.discount) / 100);
  const tax = coins(((subtotal - discount) * i.tax) / 100);
  const total = coins(subtotal - discount + tax);
  return { items, subtotal, discount, tax, total, due: coins(total - i.paid) };
}

/** Grade points on common scales. Schools differ, so the page tells people to check theirs. */
export const SCALES: Record<string, { name: string; max: number; points: Record<string, number>; classes?: [number, string][] }> = {
  '4us': { name: '4.0 scale with plus and minus', max: 4, points: { 'A+': 4, A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, 'D-': 0.7, F: 0 } },
  4: { name: '4.0 scale, whole letters', max: 4, points: { A: 4, B: 3, C: 2, D: 1, F: 0 } },
  5: {
    name: '5.0 scale (Nigeria)', max: 5, points: { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 },
    classes: [[4.5, 'First class'], [3.5, 'Second class upper'], [2.4, 'Second class lower'], [1.5, 'Third class'], [1, 'Pass']],
  },
  10: { name: '10-point scale (India)', max: 10, points: { O: 10, 'A+': 9, A: 8, 'B+': 7, B: 6, C: 5, P: 4, F: 0 } },
};
export function cgpa(i: { scale: string; previous: number; previousUnits: number; rows: { units: number; grade: string }[] }) {
  const { points: table, classes } = SCALES[i.scale];
  let units = 0;
  let points = 0;
  for (const r of i.rows) {
    units += r.units;
    points += r.units * table[r.grade];
  }
  const totalUnits = units + i.previousUnits;
  const cgpa = totalUnits ? (points + i.previous * i.previousUnits) / totalUnits : 0;
  const shown = Math.round(cgpa * 100) / 100;
  const degree = classes && (classes.find(([min]) => shown >= min)?.[1] ?? 'Below the pass mark');
  return { units, points: Math.round(points * 100) / 100, gpa: units ? points / units : 0, cgpa: shown, totalUnits, degree };
}

export function jamb(i: { jamb: number; post: number; postMax: number; olevel: number; olevelMax: number; jambShare: number; postShare: number; olevelShare: number }) {
  const share = (score: number, max: number, weight: number) => (max ? (score / max) * weight : 0);
  const parts = { jamb: share(i.jamb, 400, i.jambShare), post: share(i.post, i.postMax, i.postShare), olevel: share(i.olevel, i.olevelMax, i.olevelShare) };
  return { ...parts, total: parts.jamb + parts.post + parts.olevel };
}

/** Finds the gross figure that leaves `target`, by narrowing down. Null when no gross figure can. */
export function solveGross(target: number, net: (gross: number) => number): number | null {
  let low = 0;
  let high = Math.max(target, 1);
  while (net(high) < target) {
    low = high;
    high *= 2;
    if (high > 1e15) return null;
  }
  for (let k = 0; k < 100; k++) {
    const mid = (low + high) / 2;
    if (net(mid) < target) low = mid;
    else high = mid;
  }
  return high;
}

/** upTo 0 means no upper limit. */
export interface Band {
  upTo: number;
  rate: number;
}
export function bandTax(taxable: number, bands: Band[]) {
  let from = 0;
  const parts = bands.map((b) => {
    const top = b.upTo || Infinity;
    const part = atLeast0(Math.min(taxable, top) - from);
    const row = { from, upTo: b.upTo, rate: b.rate, part, tax: (part * b.rate) / 100 };
    from = top;
    return row;
  });
  return { parts, tax: parts.reduce((s, p) => s + p.tax, 0) };
}

interface TakeHomeRules {
  pension: number;
  pensionTaxed: boolean;
  social: number;
  /** Highest yearly pay that the social contribution applies to. 0 for none. */
  socialCap: number;
  allowance: number;
  credit: number;
  bands: Band[];
}
/** One year of employment income under any country's bands. */
export function takeHome(gross: number, r: TakeHomeRules) {
  const pension = (gross * r.pension) / 100;
  const social = (Math.min(gross, r.socialCap || Infinity) * r.social) / 100;
  const taxable = atLeast0(gross - (r.pensionTaxed ? 0 : pension) - r.allowance);
  const { parts, tax: before } = bandTax(taxable, r.bands);
  const tax = atLeast0(before - r.credit);
  return { gross, pension, social, taxable, parts, tax, net: gross - pension - social - tax };
}

/** One year of self-employment. Tax and contributions are charged on profit. */
export function selfEmployed(i: { income: number; costs: number; allowance: number; social: number; paid: number; bands: Band[] }) {
  const profit = i.income - i.costs;
  const { parts, tax } = bandTax(atLeast0(profit - i.allowance), i.bands);
  const social = (atLeast0(profit) * i.social) / 100;
  const owed = tax + social;
  return { profit, parts, tax, social, owed, left: atLeast0(owed - i.paid), keep: profit - owed, share: i.income ? (owed / i.income) * 100 : 0 };
}

export function savings(i: { start: number; monthly: number; rate: number; years: number; goal: number }) {
  const r = i.rate / 1200;
  const step = (b: number) => b * (1 + r) + i.monthly;
  const n = Math.round(i.years * 12);
  const years: { year: number; paidIn: number; interest: number; balance: number }[] = [];
  let balance = i.start;
  for (let m = 1; m <= n; m++) {
    balance = step(balance);
    if (m % 12 === 0 || m === n) {
      const paidIn = i.start + i.monthly * m;
      years.push({ year: Math.ceil(m / 12), paidIn, interest: balance - paidIn, balance });
    }
  }
  let toGoal: number | null = null;
  if (i.goal > 0) for (let m = 0, b = i.start; m <= 1200; m++, b = step(b)) if (b >= i.goal - 0.005) { toGoal = m; break; }
  // Paying in at the end of each month, the amount that reaches the goal exactly on time.
  const growth = Math.pow(1 + r, n);
  const needed = i.goal > 0 && n ? atLeast0(r ? ((i.goal - i.start * growth) * r) / (growth - 1) : (i.goal - i.start) / n) : 0;
  const paidIn = i.start + i.monthly * n;
  return { balance, paidIn, interest: balance - paidIn, years, toGoal, needed };
}

export function salesTax(i: { amount: number; rate: number; mode: string }) {
  const net = i.mode === 'remove' ? i.amount / (1 + i.rate / 100) : i.amount;
  const tax = (net * i.rate) / 100;
  return { net, tax, gross: net + tax };
}

/** Margin is profit as a share of the price. Markup is profit as a share of the cost. */
export function margin(i: { mode: string; cost: number; price: number; target: number; fixed: number }) {
  const price = i.mode === 'price' ? i.cost / (1 - i.target / 100) : i.price;
  const profit = price - i.cost;
  return { price, profit, margin: price ? (profit / price) * 100 : 0, markup: i.cost ? (profit / i.cost) * 100 : 0, breakEven: profit > 0 ? Math.ceil(i.fixed / profit - 1e-9) : null };
}

export function splitBill(i: { bill: number; tip: number; people: number; decimals: number }) {
  const unit = 10 ** i.decimals;
  const tip = (i.bill * i.tip) / 100;
  const total = i.bill + tip;
  // Rounded up to the smallest coin, so the group never comes up short.
  const each = Math.ceil((total / i.people) * unit - 1e-6) / unit;
  return { tip, total, each, extra: atLeast0(each * i.people - total) };
}

const PER_YEAR: Record<string, number> = { week: 52, fortnight: 26, month: 12 };
export function groupSavings(i: { members: number; amount: number; every: string; turn: number; fee: number }) {
  const pot = i.amount * i.members;
  const fee = (pot * i.fee) / 100;
  const toMonths = 12 / PER_YEAR[i.every];
  return {
    pot, fee, payout: pot - fee, paidIn: pot,
    months: i.members * toMonths,
    wait: i.turn * toMonths,
    /** Paid in by the time it is your turn, including that round. */
    before: i.amount * i.turn,
    after: i.amount * (i.members - i.turn),
  };
}

export function power(i: { daily: number; grid: number; fuel: number; litres: number; upkeep: number; generator: number; generatorYears: number; solar: number; solarYears: number; solarUpkeep: number }) {
  const monthlyUnits = (i.daily * 365) / 12;
  const grid = monthlyUnits * i.grid;
  const running = monthlyUnits * i.litres * i.fuel + i.upkeep;
  const generator = running + i.generator / (i.generatorYears * 12);
  const solar = i.solar / (i.solarYears * 12) + i.solarUpkeep;
  const payback = (saving: number) => (saving > 0 ? Math.ceil(i.solar / saving) : null);
  return { units: monthlyUnits, grid, generator, running, solar, vsGrid: payback(grid - i.solarUpkeep), vsGenerator: payback(running - i.solarUpkeep) };
}

export function landed(i: { goods: number; freight: number; insurance: number; fx: number; duty: number; other: number; tax: number; fees: number; units: number }) {
  const value = (i.goods + i.freight + i.insurance) * i.fx;
  const duty = (value * i.duty) / 100;
  const other = (value * i.other) / 100;
  const tax = ((value + duty + other) * i.tax) / 100;
  const total = value + duty + other + tax + i.fees;
  return { value, duty, other, tax, total, charges: total - value, each: total / i.units };
}

export interface Offer {
  pay: number;
  bonus: number;
  benefits: number;
  hours: number;
  daysOff: number;
  travel: number;
  travelHours: number;
}
export function offer(o: Offer, tax: number) {
  const cash = (o.pay + o.bonus) * (1 - tax / 100);
  const value = cash + o.benefits - o.travel * 12;
  const weeks = 52 - o.daysOff / 5;
  const hours = weeks * (o.hours + o.travelHours);
  return { cash, value, hours, hourly: value / hours };
}

/** Tidies the tiny errors computers make when adding decimals. Fine for every currency. */
const cents = (v: number) => Math.round(v * 1000) / 1000;
export function payslip(rows: { type: string; amount: number }[]) {
  const sum = (type: string) => cents(rows.filter((r) => r.type === type).reduce((s, r) => s + r.amount, 0));
  const pay = sum('pay');
  const deductions = sum('deduction');
  return { pay, deductions, net: cents(pay - deductions) };
}

export function gpaTarget(i: { current: number; done: number; left: number; target: number }) {
  const total = i.done + i.left;
  return { needed: (i.target * total - i.current * i.done) / i.left, best: (max: number) => (i.current * i.done + max * i.left) / total, worst: (i.current * i.done) / total };
}

export const examNeeded = (i: { current: number; weight: number; target: number }) => {
  const banked = i.current * (1 - i.weight / 100);
  return { needed: ((i.target - banked) / i.weight) * 100, banked, best: banked + i.weight };
};
