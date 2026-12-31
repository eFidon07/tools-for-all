import { describe, expect, it } from 'vitest';
import { cgpa, duty, invoice, jamb, loan, paye, rate, rent } from '@/lib/calc';

describe('paye', () => {
  const base = { period: 'year', gross: 6e6, rent: 1.2e6, pension: true, nhf: false, bht: 80, basic: 40, insurance: 0, homeLoan: 0 };
  it('matches the published example', () => {
    expect(paye(base).tax).toBeCloseTo(757_680);
    expect(paye(base).net).toBeCloseTo(4_858_320);
  });
  it('gives the same answer for monthly and yearly salaries', () => expect(paye({ ...base, period: 'month', gross: 5e5 })).toEqual(paye(base)));
  it('uses every band and caps rent relief', () => {
    const r = paye({ ...base, gross: 6e7, pension: false, rent: 9e6 });
    expect(r.relief).toBe(500_000);
    expect(r.tax).toBeCloseTo(330_000 + 1_620_000 + 2_730_000 + 5_750_000 + 9.5e6 * 0.25);
  });
  it('charges nothing at the minimum wage, and something just above it', () => {
    expect(paye({ ...base, gross: 840_000, pension: false, rent: 0 }).tax).toBe(0);
    expect(paye({ ...base, gross: 841_200, pension: false, rent: 0 }).tax).toBeCloseTo(6180);
  });
  it('takes NHF from basic salary', () => expect(paye({ ...base, nhf: true }).nhf).toBeCloseTo(60_000));
  it('lowers tax, but not pay, for home loan interest', () => {
    const r = paye({ ...base, homeLoan: 100_000 });
    expect(r.tax).toBeCloseTo(757_680 - 18_000);
    expect(r.net).toBeCloseTo(4_858_320 + 18_000);
  });
});

describe('rent', () => {
  const base = { rent: 1.5e6, years: 1, agency: 10, legal: 10, caution: 2e5, service: 1.5e5, saved: 3e5, months: 8 };
  it('adds every charge', () => expect(rent(base)).toMatchObject({ total: 2.15e6, need: 1.85e6, monthly: 231_250, renewal: 1.65e6 }));
  it('charges fees once when paying for two years', () => expect(rent({ ...base, years: 2 }).total).toBe(3.65e6));
  it('never asks for less than nothing', () => expect(rent({ ...base, saved: 9e6 }).need).toBe(0));
});

describe('loan', () => {
  const base = { amount: 1e6, rate: 4, per: 'month', months: 12, method: 'reducing', fee: 0 };
  it('works out both methods', () => {
    expect(loan(base).pay).toBeCloseTo(106_552.17, 1);
    expect(loan({ ...base, method: 'flat' }).pay).toBeCloseTo(123_333.33, 1);
  });
  it('ends at zero either way', () => {
    for (const method of ['reducing', 'flat']) expect(loan({ ...base, method }).schedule.at(-1)).toMatchObject({ month: 12, balance: 0 });
  });
  it('divides a yearly rate by 12', () => expect(loan({ ...base, rate: 48, per: 'year' }).pay).toBeCloseTo(loan(base).pay));
  it('handles no interest', () => expect(loan({ ...base, rate: 0 })).toMatchObject({ pay: 1e6 / 12, yearlyCost: 0 }));
  it('gives the compounded rate when there are no fees', () => expect(loan(base).yearlyCost).toBeCloseTo((1.04 ** 12 - 1) * 100, 4));
  it('counts fees in the yearly cost', () => {
    // One payment of 1,040,000 a month after receiving 990,000.
    expect(loan({ ...base, months: 1, fee: 1 }).yearlyCost).toBeCloseTo(((1.04 / 0.99) ** 12 - 1) * 100, 4);
  });
  it('handles extreme rates and an empty loan', () => {
    expect(loan({ ...base, rate: 1000, months: 360 }).yearlyCost).toBeGreaterThan(1e6);
    expect(loan({ ...base, amount: 0 }).yearlyCost).toBeNull();
  });
});

it('duty: charges VAT on everything before it', () => {
  const r = duty({ fob: 2000, freight: 300, insurance: 30, fx: 1500, duty: 20, levy: 0, surcharge: 7, fobLevy: 1, ecowas: 0.5, vat: 7.5 });
  expect(r.cif).toBe(3_495_000);
  expect(r.total).toBeCloseTo(699_000 + 48_930 + 30_000 + 17_475 + 0.075 * (3_495_000 + 795_405));
});

it('rate: taxes profit, not business costs', () => {
  const r = rate({ income: 30_000, costs: 3000, tax: 18, hours: 40, days: 5, billable: 60, off: 5 });
  expect(r.need).toBeCloseTo(39_585.37, 1);
  expect((r.need - 3000) * 0.82).toBeCloseTo(30_000);
  expect(r.hours).toBe(1128);
  expect(r.daily).toBeCloseTo(r.hourly * 8);
});

it('invoice: rounds to whole cents so the lines add up', () => {
  const r = invoice({ rows: [{ qty: 3, price: 33.335 }, { qty: 1, price: 0.1 }], discount: 10, tax: 7.5, paid: 20 });
  expect(r).toEqual({ items: [100.01, 0.1], subtotal: 100.11, discount: 10.01, tax: 6.76, total: 96.86, due: 76.86 });
});

describe('cgpa', () => {
  const rows = [[3, 'A'], [3, 'B'], [2, 'A'], [3, 'C'], [3, 'B']].map(([units, grade]) => ({ units: units as number, grade: grade as string }));
  it('matches the published example', () => expect(cgpa({ scale: '5', previous: 0, previousUnits: 0, rows })).toMatchObject({ points: 58, units: 14, cgpa: 4.14, degree: 'Second class upper' }));
  it('includes earlier semesters', () => expect(cgpa({ scale: '5', previous: 5, previousUnits: 14, rows }).cgpa).toBe(4.57));
  it('uses the 4-point scale', () => expect(cgpa({ scale: '4', previous: 0, previousUnits: 0, rows })).toMatchObject({ points: 44, cgpa: 3.14 }));
  it('does not divide by zero', () => expect(cgpa({ scale: '5', previous: 0, previousUnits: 0, rows: [] }).cgpa).toBe(0));
});

it('jamb: weighs each score', () => {
  const r = jamb({ jamb: 260, post: 65, postMax: 100, olevel: 15, olevelMax: 20, jambShare: 50, postShare: 40, olevelShare: 10 });
  expect(r).toEqual({ jamb: 32.5, post: 26, olevel: 7.5, total: 66 });
});
