import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CURRENCIES, guessCurrency } from '@/lib/currencies';
import type { FormState } from '@/lib/fields';
import { money, symbol, whole } from '@/lib/format';
import { readHash, shareHash } from '@/lib/share';
import { addToShelf, makeBackup, readSaved, restore, restoreBackup, writeSaved } from '@/lib/storage';
import { blankDocument, documentSample, evaluate, isUntouched, missing, sampleState, type CalculatorDef, type DocumentDef, type ToolDef } from '@/lib/tool';
import { contents } from '@/tools';
import { tool as cgpa } from '@/tools/cgpa/tool';
import { tool as invoice } from '@/tools/invoice/tool';
import { tool as loan } from '@/tools/loan/tool';
import { tool as margin } from '@/tools/margin/tool';
import { tool as offers } from '@/tools/offers/tool';
import { tool as quote } from '@/tools/quote/tool';
import { tool as rate } from '@/tools/rate/tool';
import { nextNumber } from '@/tools/sales';
import { tool as power } from '@/tools/power/tool';
import { tool as takehome } from '@/tools/takehome/tool';
import { tool as target } from '@/tools/target/tool';
import { tool as weighted } from '@/tools/weighted/tool';

const tools = await Promise.all(contents.map(async (c) => (await import(`../src/tools/${c.id}/tool.tsx`)).tool as ToolDef));
const calculators = tools.filter((t): t is CalculatorDef => t.kind === 'calculator');
const documents = tools.filter((t): t is DocumentDef => t.kind === 'document');
const errorsWith = (tool: ToolDef, values: Record<string, string>) => evaluate(tool, { ...sampleState(tool), values: { ...sampleState(tool).values, ...values } }).errors;

it('every tool has a page, and slugs, titles and descriptions are unique', () => {
  expect(tools.map((t) => t.id)).toEqual(contents.map((c) => c.id));
  expect(contents.filter((c) => c.document).map((c) => c.id)).toEqual(documents.map((t) => t.id));
  for (const key of ['slug', 'title', 'description'] as const) expect(new Set(contents.map((c) => c[key])).size).toBe(contents.length);
  for (const c of contents) expect(c.description.length, c.id).toBeLessThanOrEqual(160);
});

it('every sample is valid in every currency', () => {
  for (const cur of Object.keys(CURRENCIES)) {
    for (const t of calculators) {
      const r = evaluate(t, sampleState(t, cur), cur);
      expect(r.errors, `${t.id} ${cur}`).toEqual({});
      expect(t.headline(r.parsed), `${t.id} ${cur}`).not.toMatch(/NaN|Infinity|undefined/);
    }
    for (const t of documents) expect(evaluate(t, documentSample(t, blankDocument(t, true, cur)), cur).errors, `${t.id} ${cur}`).toEqual({});
  }
});

describe('currency', () => {
  it('is guessed from the time zone', () => {
    expect(['Africa/Lagos', 'Asia/Kolkata', 'Europe/Sofia', 'Australia/Perth', 'America/Argentina/Salta', 'Asia/Tashkent', 'America/New_York', ''].map(guessCurrency)).toEqual(['NGN', 'INR', 'EUR', 'AUD', 'ARS', 'UZS', 'USD', 'USD']);
  });
  it('is written with its own sign and coins', () => {
    expect([money('NGN', 1200), money('JPY', 1200), money('KWD', 1.5).slice(-5), whole('GBP', 1200.4), whole('USD', -0.2)]).toEqual(['₦1,200.00', '¥1,200', '1.500', '£1,200', '$0']);
    for (const code of Object.keys(CURRENCIES)) expect(symbol(code).length, code).toBeGreaterThan(0);
  });
  it('sizes samples to suit', () => {
    expect(sampleState(loan, 'NGN').values.amount).toBe('10,000,000');
    expect(sampleState(loan).values.amount).toBe('10,000');
  });
});

describe('impossible values are refused', () => {
  it.each<[string, ToolDef, Record<string, string>, string]>([
    ['CGPA above the scale', cgpa, { previous: '9', previousUnits: '100' }, 'previous'],
    ['CGPA with no units', cgpa, { previous: '4' }, 'previousUnits'],
    ['no billable hours', rate, { billable: '0' }, 'billable'],
    ['no months on a loan', loan, { months: '0' }, 'months'],
    ['GPA target above the scale', target, { target: '4.5' }, 'target'],
    ['deductions above the salary', takehome, { pension: '60', social: '50' }, 'social'],
    ['a margin of 100%', margin, { target: '100' }, 'target'],
    ['no working hours in an offer', offers, { hours_a: '0' }, 'hours_a'],
  ])('%s', (_, tool, values, field) => expect(errorsWith(tool, values)).toHaveProperty(field));
});

it('tax bands must rise, and the last must have no limit', () => {
  const start = sampleState(takehome);
  const withBands = (...upTo: string[]) => evaluate(takehome, { ...start, rows: upTo.map((u) => ({ upTo: u, rate: '10' })) }).errors;
  expect(withBands('100', '50', '')).toHaveProperty('row1-upTo');
  expect(withBands('100', '200')).toHaveProperty('row1-upTo');
  expect(withBands('100', '200', '')).toEqual({});
});

it('a grade from another scale has to be chosen again', () => {
  const start = sampleState(cgpa);
  expect(evaluate(cgpa, { values: { ...start.values, scale: '5' }, rows: [{ course: 'Maths', units: '3', grade: 'A-' }] }).errors).toHaveProperty('row0-grade');
});

it('weighted grades refuse scores over the maximum and shares over 100%', () => {
  const rows = (score: string, weight: string) => evaluate(weighted, { values: {}, rows: [{ name: '', score: '5', max: '10', weight: '60' }, { name: '', score, max: '10', weight }] }).errors;
  expect(rows('11', '40')).toHaveProperty('row1-score');
  expect(rows('9', '50')).toHaveProperty('row1-weight');
  expect(rows('9', '40')).toEqual({});
});

it('a generator only counts when someone asks to compare one', () => {
  const start = sampleState(power);
  const values = { ...start.values, fuel: '0', upkeep: '0', generator: '1' };
  expect(power.headline(evaluate(power, { ...start, values }).parsed)).toMatch(/^Solar/);
  expect(power.headline(evaluate(power, { ...start, values: { ...values, compare: true } }).parsed)).toMatch(/^Generator/);
});

it('no page is written for one country', () => {
  expect(JSON.stringify(contents)).not.toMatch(/nigerian|naira|₦|jamb|utme|for nigeria/i);
  for (const t of tools) expect(JSON.stringify([t.fields, t.rows?.example]).replace(/Nigerian naira/g, ''), t.id).not.toMatch(/nigeria|naira|₦/i);
});

it('hidden boxes never block a result', () => {
  expect(errorsWith(margin, { mode: 'price', price: 'abc' })).toEqual({});
  expect(errorsWith(margin, { mode: 'margin', price: 'abc' })).toHaveProperty('price');
});

describe('documents', () => {
  it('count as untouched until something other than a date changes', () => {
    const start = blankDocument(invoice, true);
    expect(isUntouched(invoice, start)).toBe(true);
    expect(isUntouched(invoice, { ...start, values: { ...start.values, date: '2020-01-01' } })).toBe(true);
    expect(isUntouched(invoice, { ...start, values: { ...start.values, from: 'Me' } })).toBe(false);
    expect(isUntouched(invoice, { ...start, rows: [] })).toBe(true);
  });
  it('list what is still missing', () => {
    const start = blankDocument(invoice, true);
    expect(missing(invoice, { ...start, values: { ...start.values, from: 'Me' } })).toEqual(['bill to', 'bank', 'account number or iban', 'account name', 'item description', 'item price']);
  });
  it('invoice numbers go up and keep their style', () => {
    expect(nextNumber(['INV-009', 'INV-002'], 'INV-001')).toBe('INV-010');
    expect(nextNumber(['2026/7a'], 'INV-001')).toBe('2026/8a');
    expect(nextNumber(['draft'], 'INV-001')).toBe('INV-001');
  });
});

it('saved data that no longer fits is ignored', () => {
  const start = sampleState(loan);
  for (const bad of [null, 5, [], { values: 'x' }]) expect(restore(loan, bad, start)).toBe(start);
  const mixed = restore(loan, { values: { amount: '9', per: 'decade', fee: true, old: '1' }, rows: 3 }, start);
  expect(mixed).toEqual<FormState>({ values: { ...start.values, amount: '9' }, rows: [] });
});

describe('saved in the browser', () => {
  beforeEach(() => {
    const store: Record<string, string> = {};
    const api = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, removeItem: (k: string) => { delete store[k]; } };
    vi.stubGlobal('localStorage', new Proxy(api, { ownKeys: () => Object.keys(store), getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }));
  });

  it('logos can only be pictures held in the page', () => {
    const start = blankDocument(invoice, false);
    const logo = (v: string) => restore(invoice, { values: { logo: v } }, start).values.logo;
    expect(logo('data:image/png;base64,AAAA')).toBe('data:image/png;base64,AAAA');
    expect(logo('https://example.com/track.png')).toBe('');
    expect(logo('data:image/svg+xml;base64,AAAA')).toBe('');
  });

  it('a quote becomes an invoice, and an invoice a receipt', () => {
    const blank = blankDocument(quote, true, 'KES');
    const form = { values: { ...blank.values, from: 'Me', to: 'Acme', tax: '10' }, rows: [{ desc: 'Logo', qty: '2', price: '50' }] };
    addToShelf('invoice', () => ({ values: { no: 'INV-007', bank: 'My Bank' }, rows: [] }));
    addToShelf('invoice', (all) => quote.convert!.make(evaluate(quote, form).parsed, form, all));
    const { current, docs } = readSaved('invoice') as { current: string; docs: { id: string; form: FormState }[] };
    expect([current, docs.length]).toEqual(['2', 2]);
    const made = restore(invoice, docs[1].form, blankDocument(invoice, true));
    expect(made.values).toMatchObject({ no: 'INV-008', to: 'Acme', cur: 'KES', bank: 'My Bank', tax: '10' });
    expect(made.rows).toEqual(form.rows);
    expect(invoice.convert!.make(evaluate(invoice, made).parsed, made, []).values).toMatchObject({ no: 'R-001', amount: '110', cur: 'KES', reason: 'Invoice INV-008' });
  });

  it('a backup brings everything back and refuses other files', () => {
    const ids = contents.map((c) => c.id);
    writeSaved('loan', { values: { amount: '5' }, rows: [] });
    writeSaved('currency', 'KES');
    const backup = makeBackup();
    writeSaved('loan', { values: { amount: '9' }, rows: [] });
    writeSaved('rent', { values: {}, rows: [] });
    for (const bad of ['hello', '{}', '{"app":"other","data":{}}']) expect(restoreBackup(bad, ids)).toBeNull();
    expect(readSaved('rent')).not.toBeNull();
    expect(restoreBackup(backup, ids)).toBe(1);
    expect([readSaved('loan'), readSaved('rent'), readSaved('currency')]).toEqual([{ values: { amount: '5' }, rows: [] }, null, 'KES']);
  });
});

it('shared links carry the figures, and damaged ones are ignored', () => {
  const state = { values: { amount: '₦5', b: true }, rows: [{ x: 'é' }] };
  expect(readHash(shareHash(state, 'NGN'))).toEqual({ c: 'NGN', ...state });
  for (const bad of ['', '#s=', '#s=abc', '#money']) expect(readHash(bad)).toBeNull();
});
