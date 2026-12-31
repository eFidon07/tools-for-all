import type { ComponentType } from 'react';
import { initialValues, isNumeric, parseForm, type Errors, type Field, type FormState, type Parsed, type Values } from './fields';
import { isoDate } from './format';

export interface RowsDef {
  label: string;
  add: string;
  /** Used in "Remove course 2". */
  noun: string;
  fields: Field[];
  /** Calculators open with these. Document tools only show them in the sample preview. */
  example: Record<string, string>[];
}

interface Base {
  id: string;
  fields: Field[];
  rows?: RowsDef;
  /** Problems that involve more than one box. Only called when every box is valid on its own. */
  check?: (p: Parsed) => Errors;
  /** One line, read out by screen readers when the result changes. */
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
  /** Number for the next document, given all the saved ones. */
  next?: (all: Values[]) => Values;
}
export type ToolDef = CalculatorDef | DocumentDef;

const emptyRow = (tool: ToolDef) => initialValues(tool.rows!.fields) as Record<string, string>;
export const newRow = emptyRow;

/** What a calculator opens with: working sample figures. */
export const sampleState = (tool: ToolDef): FormState => ({ values: initialValues(tool.fields), rows: tool.rows?.example ?? [] });

/** What a document tool opens with: empty boxes, with sensible terms and dates filled in. */
export const blankDocument = (tool: DocumentDef, withDates: boolean): FormState => ({
  values: {
    ...initialValues(tool.fields),
    ...(withDates ? Object.fromEntries(Object.entries(tool.dates ?? {}).map(([id, days]) => [id, isoDate(days)])) : {}),
  },
  rows: tool.rows ? [emptyRow(tool)] : [],
});

/** True until the visitor changes something other than a date. */
export function isUntouched(tool: DocumentDef, state: FormState) {
  const start = blankDocument(tool, false);
  return (
    tool.fields.every((f) => f.kind === 'date' || state.values[f.id] === start.values[f.id]) &&
    state.rows.every((r) => tool.rows!.fields.every((f) => (r[f.id] ?? '') === (start.rows[0][f.id] ?? '')))
  );
}

/** Example text in place of empty boxes, for the preview shown before anything is typed. */
export const documentSample = (tool: DocumentDef, state: FormState): FormState => ({
  values: Object.fromEntries(tool.fields.map((f) => [f.id, f.example ?? state.values[f.id]])),
  rows: tool.rows?.example ?? [],
});

export function evaluate(tool: ToolDef, state: FormState) {
  const { parsed, errors } = parseForm(tool.fields, tool.rows?.fields ?? [], state);
  return { parsed, errors: Object.keys(errors).length ? errors : (tool.check?.(parsed) ?? {}) };
}

/** Labels of required boxes that are still empty. */
export function missing(tool: DocumentDef, state: FormState) {
  const blank = (f: Field, v: unknown) => f.required && (typeof v !== 'string' || !v.trim() || (isNumeric(f) && v === '0'));
  const list = tool.fields.filter((f) => blank(f, state.values[f.id])).map((f) => f.label.toLowerCase());
  for (const f of tool.rows?.fields ?? []) {
    if (state.rows.length === 0 || state.rows.some((r) => blank(f, r[f.id]))) list.push(`${tool.rows!.noun} ${f.label.toLowerCase()}`);
  }
  return list;
}
