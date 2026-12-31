import { describe, expect, it } from 'vitest';
import type { FormState } from '@/lib/fields';
import { restore } from '@/lib/storage';
import { blankDocument, documentSample, evaluate, isUntouched, missing, sampleState, type DocumentDef, type ToolDef } from '@/lib/tool';
import { contents } from '@/tools';
import { tool as cgpa } from '@/tools/cgpa/tool';
import { tool as contract } from '@/tools/contract/tool';
import { tool as cv } from '@/tools/cv/tool';
import { tool as duty } from '@/tools/duty/tool';
import { nextNumber, tool as invoice } from '@/tools/invoice/tool';
import { tool as jamb } from '@/tools/jamb/tool';
import { tool as loan } from '@/tools/loan/tool';
import { tool as paye } from '@/tools/paye/tool';
import { tool as rate } from '@/tools/rate/tool';
import { tool as rent } from '@/tools/rent/tool';

const calculators = [paye, rent, loan, duty, rate, cgpa, jamb];
const documents = [invoice, contract, cv] as DocumentDef[];
const errorsWith = (tool: ToolDef, values: Record<string, string>) => evaluate(tool, { ...sampleState(tool), values: { ...sampleState(tool).values, ...values } }).errors;

it('every tool has a page, and slugs, titles and descriptions are unique', () => {
  expect(contents.map((c) => c.id).sort()).toEqual([...calculators, ...documents].map((t) => t.id).sort());
  for (const key of ['slug', 'title', 'description'] as const) expect(new Set(contents.map((c) => c[key])).size).toBe(contents.length);
  for (const c of contents) expect(c.description.length, c.id).toBeLessThanOrEqual(160);
});

it('every sample is valid', () => {
  for (const t of calculators) expect(evaluate(t, sampleState(t)).errors, t.id).toEqual({});
  for (const t of documents) expect(evaluate(t, documentSample(t, blankDocument(t, true))).errors, t.id).toEqual({});
});

describe('impossible values are refused', () => {
  it.each<[string, ToolDef, Record<string, string>, string]>([
    ['CGPA above the scale', cgpa, { previous: '9', previousUnits: '100' }, 'previous'],
    ['CGPA with no units', cgpa, { previous: '4' }, 'previousUnits'],
    ['JAMB above 400', jamb, { jamb: '2600' }, 'jamb'],
    ['post-UTME above its maximum', jamb, { post: '650' }, 'post'],
    ['shares that do not reach 100', jamb, { jambShare: '40' }, 'jambShare'],
    ['no billable hours', rate, { billable: '0' }, 'billable'],
    ['insurance above salary', paye, { insurance: '50m' }, 'insurance'],
    ['no months on a loan', loan, { months: '0' }, 'months'],
  ])('%s', (_, tool, values, field) => expect(errorsWith(tool, values)).toHaveProperty(field));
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
    expect(missing(invoice, { ...start, values: { ...start.values, from: 'Me' } })).toEqual(['bill to', 'bank', 'account number', 'account name', 'item description', 'item price']);
  });
  it('invoice numbers go up and keep their style', () => {
    expect(nextNumber(['INV-009', 'INV-002'])).toBe('INV-010');
    expect(nextNumber(['2026/7a'])).toBe('2026/8a');
    expect(nextNumber(['draft'])).toBe('INV-001');
  });
});

it('saved data that no longer fits is ignored', () => {
  const start = sampleState(paye);
  for (const bad of [null, 5, [], { values: 'x' }]) expect(restore(paye, bad, start)).toBe(start);
  const mixed = restore(paye, { values: { gross: '9', period: 'decade', pension: 'yes', old: '1' }, rows: 3 }, start);
  expect(mixed).toEqual<FormState>({ values: { ...start.values, gross: '9' }, rows: [] });
});
