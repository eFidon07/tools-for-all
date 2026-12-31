import { describe, expect, it } from 'vitest';
import {
  bandTax, cgpa, duty, examNeeded, gpaTarget, groupSavings, invoice, jamb, landed, loan, margin, offer, paye, payslip, power, rate, rent, salesTax, savings, selfEmployed, solveGross,
  splitBill, takeHome,
} from '@/lib/calc';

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
  const base = { rent: 1200, perYear: 12, upfront: 1, agency: 0, legal: 0, deposit: 1200, moving: 400, service: 0, saved: 800, months: 4 };
  it('adds every charge on a monthly rent', () => expect(rent(base)).toMatchObject({ total: 2800, need: 2000, monthly: 500, year: 14_400 }));
  it('bases fees on a year of rent, however much is paid upfront', () => {
    expect(rent({ ...base, agency: 10 }).agency).toBe(1440);
    const yearly = { rent: 1.5e6, perYear: 1, upfront: 2, agency: 10, legal: 10, deposit: 2e5, moving: 0, service: 1.5e5, saved: 3e5, months: 8 };
    expect(rent(yearly).total).toBe(3.65e6);
  });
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
  const r = invoice({ rows: [{ qty: 3, price: 33.335 }, { qty: 1, price: 0.1 }], discount: 10, tax: 7.5, paid: 20, cur: 'USD' });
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
it('invoice: rounds to the smallest coin of the currency', () => {
  const i = { rows: [{ qty: 1, price: 100.4567 }], discount: 0, tax: 10, paid: 0 };
  expect(invoice({ ...i, cur: 'JPY' })).toMatchObject({ subtotal: 100, tax: 10, due: 110 });
  expect(invoice({ ...i, cur: 'KWD' })).toMatchObject({ subtotal: 100.457, tax: 10.046, due: 110.503 });
});

const bands = [{ upTo: 10_000, rate: 0 }, { upTo: 45_000, rate: 20 }, { upTo: 0, rate: 40 }];

describe('take-home pay for any country', () => {
  const rules = { pension: 5, pensionTaxed: false, social: 6, socialCap: 0, allowance: 0, credit: 0, bands };
  it('applies each band to its own slice', () => {
    expect(bandTax(45_000, bands).tax).toBe(7000);
    expect(bandTax(5000, bands).tax).toBe(0);
    // 50,000 less 2,500 pension is 47,500: 35,000 at 20% and 2,500 at 40%.
    expect(takeHome(50_000, rules)).toMatchObject({ taxable: 47_500, tax: 8000, pension: 2500, social: 3000, net: 36_500 });
  });
  it('handles taxed pensions, limits, allowances and credits', () => {
    expect(takeHome(50_000, { ...rules, pensionTaxed: true }).tax).toBe(9000);
    expect(takeHome(50_000, { ...rules, socialCap: 20_000 }).social).toBe(1200);
    expect(takeHome(50_000, { ...rules, allowance: 2500 }).tax).toBe(7000);
    expect(takeHome(50_000, { ...rules, credit: 1000 }).tax).toBe(7000);
    expect(takeHome(12_000, { ...rules, credit: 1000 }).tax).toBe(0);
  });
  it('finds the salary behind a take-home figure, or says there is none', () => {
    expect(solveGross(36_500, (g) => takeHome(g, rules).net)).toBeCloseTo(50_000, 4);
    expect(solveGross(100, () => 0)).toBeNull();
  });
  it('solves PAYE across the minimum wage jump', () => {
    const net = (gross: number) => paye({ period: 'year', gross, rent: 0, pension: true, nhf: false, bht: 80, basic: 40, insurance: 0, homeLoan: 0 }).net;
    for (const target of [500_000, 800_000, 5e6]) expect(net(solveGross(target, net)!), String(target)).toBeGreaterThanOrEqual(target - 0.01);
  });
});

it('freelance tax: charges profit and turns it into a share of income', () => {
  const i = { income: 40_000, costs: 6000, allowance: 0, social: 9, paid: 1000, bands };
  const r = selfEmployed(i);
  expect(r).toMatchObject({ profit: 34_000, tax: 4800, social: 3060, owed: 7860, left: 6860 });
  expect(r.share).toBeCloseTo(19.65);
  expect(selfEmployed({ ...i, costs: 50_000 })).toMatchObject({ profit: -10_000, owed: 0 });
});

describe('savings', () => {
  it('adds up without interest', () => {
    const r = savings({ start: 100, monthly: 10, rate: 0, years: 2, goal: 340 });
    expect(r).toMatchObject({ balance: 340, interest: 0, toGoal: 24, needed: 10 });
    expect(r.years.map((y) => y.balance)).toEqual([220, 340]);
  });
  it('compounds monthly', () => {
    const g = (1 + 0.05 / 12) ** 60;
    expect(savings({ start: 1000, monthly: 200, rate: 5, years: 5, goal: 0 }).balance).toBeCloseTo(1000 * g + (200 * (g - 1)) / (0.05 / 12), 4);
  });
  it('finds a monthly amount that meets the goal on time', () => {
    const { needed } = savings({ start: 1000, monthly: 0, rate: 5, years: 5, goal: 15_000 });
    expect(savings({ start: 1000, monthly: needed, rate: 5, years: 5, goal: 0 }).balance).toBeCloseTo(15_000, 4);
  });
  it('says when a goal is never reached', () => expect(savings({ start: 0, monthly: 0, rate: 5, years: 1, goal: 10 }).toGoal).toBeNull());
});

it('sales tax goes on and comes back off', () => {
  expect(salesTax({ amount: 100, rate: 20, mode: 'add' })).toEqual({ net: 100, tax: 20, gross: 120 });
  expect(salesTax({ amount: 120, rate: 20, mode: 'remove' })).toEqual({ net: 100, tax: 20, gross: 120 });
});

it('margin is a share of the price, markup of the cost', () => {
  const r = margin({ mode: 'price', cost: 12, price: 0, target: 40, fixed: 1500 });
  expect(r.price).toBeCloseTo(20);
  expect(r.markup).toBeCloseTo(66.667, 2);
  expect(r.breakEven).toBe(188);
  expect(margin({ mode: 'margin', cost: 12, price: 10, target: 0, fixed: 1500 })).toMatchObject({ margin: -20, breakEven: null });
});

it('a split bill is always covered', () => {
  const r = splitBill({ bill: 100, tip: 0, people: 3, decimals: 2 });
  expect(r.each).toBe(33.34);
  expect(r.extra).toBeCloseTo(0.02);
  expect(splitBill({ bill: 84, tip: 10, people: 4, decimals: 2 }).each).toBe(23.1);
  expect(splitBill({ bill: 1000, tip: 0, people: 3, decimals: 0 }).each).toBe(334);
});

it('group savings', () => {
  expect(groupSavings({ members: 10, amount: 100, every: 'month', turn: 4, fee: 5 })).toEqual({ pot: 1000, fee: 50, payout: 950, paidIn: 1000, months: 10, wait: 4, before: 400, after: 600 });
  expect(groupSavings({ members: 26, amount: 1, every: 'fortnight', turn: 13, fee: 0 }).months).toBeCloseTo(12);
});

it('power: spreads equipment over its life', () => {
  const r = power({ daily: 12, grid: 0.2, fuel: 1, litres: 0.5, upkeep: 10, generator: 600, generatorYears: 5, solar: 3600, solarYears: 10, solarUpkeep: 5 });
  expect(r).toMatchObject({ units: 365, grid: 73, running: 192.5, generator: 202.5, solar: 35 });
  expect(r.vsGrid).toBe(53); // 3,600 / 68
  expect(r.vsGenerator).toBe(20); // 3,600 / 187.5
});

it('landed cost: tax is charged on duty too', () => {
  const r = landed({ goods: 2000, freight: 300, insurance: 30, fx: 1, duty: 10, other: 0, tax: 20, fees: 150, units: 100 });
  expect(r.duty).toBe(233);
  expect(r.tax).toBeCloseTo(512.6);
  expect(r.total).toBeCloseTo(3225.6);
  expect(r.each).toBeCloseTo(32.256);
});

it('job offers: counts travel in both money and hours', () => {
  const r = offer({ pay: 50_000, bonus: 0, benefits: 1000, hours: 40, daysOff: 20, travel: 100, travelHours: 10 }, 20);
  expect(r).toMatchObject({ cash: 40_000, value: 39_800, hours: 2400 });
  expect(r.hourly).toBeCloseTo(16.583, 2);
});

it('payslip: pay less deductions, without stray decimals', () => {
  expect(payslip([{ type: 'pay', amount: 0.1 }, { type: 'pay', amount: 0.2 }, { type: 'deduction', amount: 0.1 }])).toEqual({ pay: 0.3, deductions: 0.1, net: 0.2 });
});

it('GPA target and final exam', () => {
  const g = gpaTarget({ current: 3.2, done: 60, left: 60, target: 3.5 });
  expect(g.needed).toBeCloseTo(3.8);
  expect(g.best(4)).toBeCloseTo(3.6);
  const e = examNeeded({ current: 72, weight: 40, target: 75 });
  expect(e.needed).toBeCloseTo(79.5);
  expect(e.best).toBeCloseTo(83.2);
});
