// Pure sums. No page code in here, so every one can be tested on its own.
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

export function rent(i: { rent: number; years: number; agency: number; legal: number; caution: number; service: number; saved: number; months: number }) {
  const base = i.rent * i.years;
  const agency = (i.rent * i.agency) / 100;
  const legal = (i.rent * i.legal) / 100;
  const total = base + agency + legal + i.caution + i.service;
  const need = atLeast0(total - i.saved);
  return { base, agency, legal, total, need, monthly: need / Math.max(1, i.months), renewal: i.rent + i.service };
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

const cents = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;
export function invoice(i: { rows: { qty: number; price: number }[]; discount: number; tax: number; paid: number }) {
  const items = i.rows.map((r) => cents(r.qty * r.price));
  const subtotal = cents(items.reduce((a, b) => a + b, 0));
  const discount = cents((subtotal * i.discount) / 100);
  const tax = cents(((subtotal - discount) * i.tax) / 100);
  const total = cents(subtotal - discount + tax);
  return { items, subtotal, discount, tax, total, due: cents(total - i.paid) };
}

const POINTS: Record<string, Record<string, number>> = {
  5: { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 },
  4: { A: 4, B: 3, C: 2, D: 1, E: 0, F: 0 },
};
const CLASSES: Record<string, [number, string][]> = {
  5: [[4.5, 'First class'], [3.5, 'Second class upper'], [2.4, 'Second class lower'], [1.5, 'Third class'], [1, 'Pass']],
  4: [[3.5, 'First class'], [3, 'Second class upper'], [2, 'Second class lower'], [1, 'Third class']],
};
export function cgpa(i: { scale: string; previous: number; previousUnits: number; rows: { units: number; grade: string }[] }) {
  let units = 0;
  let points = 0;
  for (const r of i.rows) {
    units += r.units;
    points += r.units * POINTS[i.scale][r.grade];
  }
  const totalUnits = units + i.previousUnits;
  const cgpa = totalUnits ? (points + i.previous * i.previousUnits) / totalUnits : 0;
  const shown = Math.round(cgpa * 100) / 100;
  const degree = CLASSES[i.scale].find(([min]) => shown >= min)?.[1] ?? 'Below the pass mark';
  return { units, points, gpa: units ? points / units : 0, cgpa: shown, totalUnits, degree };
}

export function jamb(i: { jamb: number; post: number; postMax: number; olevel: number; olevelMax: number; jambShare: number; postShare: number; olevelShare: number }) {
  const share = (score: number, max: number, weight: number) => (max ? (score / max) * weight : 0);
  const parts = { jamb: share(i.jamb, 400, i.jambShare), post: share(i.post, i.postMax, i.postShare), olevel: share(i.olevel, i.olevelMax, i.olevelShare) };
  return { ...parts, total: parts.jamb + parts.post + parts.olevel };
}
