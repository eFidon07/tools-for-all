import type { ComponentType } from 'react';
import { DEFAULT_CURRENCY, isCurrency, sampleScale } from './currencies';
import { initialValues, isNumeric, parseForm, parseNumber, tidyNumber, type Errors, type Field, type FormState, type Parsed, type Values } from './fields';
import { isoDate } from './format';

export interface RowsDef {
  label: string;
  add: string;
  /** Used in "Remove course 2". */
  noun: string;
  hint?: string;
  fields: Field[];
  /** Tailwind grid columns for one row, including the Remove button. */
  columns?: string;
  /** Calculators open with these. Document tools only show them in the sample preview. */
  example: Record<string, string>[];
}

interface Base {
  id: string;
  fields: Field[];
  rows?: RowsDef;
  /** Set on tools for one country, whose currency never changes. */
  currency?: string;
  /** Problems that involve more than one box. Only called when every box is valid on its own. */
  check?: (p: Parsed) => Errors;
  /** One line, read out by screen readers when the result changes and used when sharing. */
  headline: (p: Parsed) => string;
  Result: ComponentType<{ p: Parsed }>;
}
export interface CalculatorDef extends Base {
  kind: 'calculator';
}
export interface DocumentDef extends Base {
  kind: 'document';
  /** "invoice", "contract", "CV" */
  noun: string;
  /** Date fields and how many days from today they start at. */
  dates?: Record<string, number>;
  /** Name in the list of saved documents. */
  docLabel: (v: Values) => string;
  /** Fields carried over when starting another one. */
  keep: string[] | 'all';
  /** Also carry over the list, as on a monthly payslip. */
  keepRows?: boolean;
  /** Number for the next document, given all the saved ones. */
  next?: (all: Values[]) => Values;
  /** Turns this document into another kind, such as a quote into an invoice. */
  convert?: { to: string; path: string; label: string; make: (p: Parsed, form: FormState, saved: Values[]) => FormState };
}
export type ToolDef = CalculatorDef | DocumentDef;

export const newRow = (tool: ToolDef) => initialValues(tool.rows!.fields) as Record<string, string>;

/** The currency for this form: fixed by the tool, chosen in the document, or chosen for the whole site. */
export const currencyOf = (tool: ToolDef, state: FormState, site: string) =>
  tool.currency ?? (isCurrency(state.values.cur) ? state.values.cur : site);

function scaled<T extends Values>(fields: Field[], v: T, cur: string): T {
  const scale = sampleScale(cur);
  if (scale === 1) return v;
  return Object.fromEntries(
    Object.entries(v).map(([id, x]) => {
      const n = fields.find((f) => f.id === id)?.kind === 'money' && typeof x === 'string' && x ? parseNumber(x) : null;
      return [id, n === null ? x : tidyNumber(n * scale)];
    }),
  ) as T;
}

/** What a calculator opens with: working sample figures, sized to suit the currency. */
export function sampleState(tool: ToolDef, site = DEFAULT_CURRENCY): FormState {
  const cur = tool.currency ? DEFAULT_CURRENCY : site;
  return { values: scaled(tool.fields, initialValues(tool.fields), cur), rows: (tool.rows?.example ?? []).map((r) => scaled(tool.rows!.fields, r, cur)) };
}

/** What a document tool opens with: empty boxes, with sensible terms and dates filled in. */
export const blankDocument = (tool: DocumentDef, withDates: boolean, cur = DEFAULT_CURRENCY): FormState => ({
  values: {
    ...initialValues(tool.fields),
    ...(tool.fields.some((f) => f.id === 'cur') ? { cur } : {}),
    ...(withDates ? Object.fromEntries(Object.entries(tool.dates ?? {}).map(([id, days]) => [id, isoDate(days)])) : {}),
  },
  rows: tool.rows ? [newRow(tool)] : [],
});

/** True until the visitor changes something other than a date or the currency. */
export function isUntouched(tool: DocumentDef, state: FormState) {
  const start = blankDocument(tool, false);
  return (
    tool.fields.every((f) => f.kind === 'date' || f.id === 'cur' || state.values[f.id] === start.values[f.id]) &&
    state.rows.every((r) => tool.rows!.fields.every((f) => (r[f.id] ?? '') === (start.rows[0][f.id] ?? '')))
  );
}

/** Example text in place of empty boxes, for the preview shown before anything is typed. */
export function documentSample(tool: DocumentDef, state: FormState): FormState {
  const cur = currencyOf(tool, state, DEFAULT_CURRENCY);
  const values = Object.fromEntries(tool.fields.map((f) => [f.id, f.example ?? state.values[f.id]]));
  return { values: scaled(tool.fields, values, cur), rows: (tool.rows?.example ?? []).map((r) => scaled(tool.rows!.fields, r, cur)) };
}

export function evaluate(tool: ToolDef, state: FormState, site = DEFAULT_CURRENCY) {
  const { parsed, errors } = parseForm(tool.fields, tool.rows?.fields ?? [], state, currencyOf(tool, state, site));
  return { parsed, errors: Object.keys(errors).length ? errors : (tool.check?.(parsed) ?? {}) };
}

/** The numbers behind a worked example on a page. */
export const samplePage = (tool: ToolDef) => evaluate(tool, sampleState(tool)).parsed;

/** Labels of required boxes that are still empty. */
export function missing(tool: DocumentDef, state: FormState) {
  const blank = (f: Field, v: unknown) => f.required && (typeof v !== 'string' || !v.trim() || (isNumeric(f) && v === '0'));
  const list = tool.fields.filter((f) => blank(f, state.values[f.id])).map((f) => f.label.toLowerCase());
  for (const f of tool.rows?.fields ?? []) {
    if (state.rows.length === 0 || state.rows.some((r) => blank(f, r[f.id]))) list.push(`${tool.rows!.noun} ${f.label.toLowerCase()}`);
  }
  return list;
}
