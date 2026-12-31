export type Kind = 'money' | 'percent' | 'number' | 'text' | 'area' | 'check' | 'date' | 'select';

export interface Field {
  id: string;
  label: string;
  kind: Kind;
  /** What the form opens with. */
  initial?: string | boolean;
  /** Greyed-out example. Document tools also use it in the sample preview. */
  example?: string;
  hint?: string;
  options?: Record<string, string>;
  min?: number;
  max?: number;
  whole?: boolean;
  /** Document tools list these as still missing until they are filled in. */
  required?: boolean;
  wide?: boolean;
  /** Rarely changed, so it sits under "More options". */
  more?: boolean;
}

export type Values = Record<string, string | boolean>;
export interface FormState {
  values: Values;
  rows: Record<string, string>[];
}
export type Errors = Record<string, string>;

/** Form text turned into usable values. n: numbers, s: text, b: ticks. */
export interface Parsed {
  n: Record<string, number>;
  s: Record<string, string>;
  b: Record<string, boolean>;
  rows: { n: Record<string, number>; s: Record<string, string> }[];
}

const NUMERIC: Kind[] = ['money', 'percent', 'number'];
export const isNumeric = (f: Field) => NUMERIC.includes(f.kind);

const UNITS: Record<string, number> = { k: 1e3, thousand: 1e3, m: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9 };

/**
 * Reads what people really type: "500,000", "₦500k", "1.2m", "7.5%".
 * Blank counts as 0. Returns null when it is not a number, rather than guessing.
 */
export function parseNumber(text: string, kind: Kind = 'money'): number | null {
  let t = text.trim().toLowerCase().replace(/[,\s]/g, '');
  if (!t) return 0;
  if (kind === 'money') t = t.replace(/^(-?)(?:ngn|usd|[₦$£€n])/, '$1');
  if (kind === 'percent') t = t.replace(/%$/, '');
  const m = t.match(/^(-?(?:\d+\.?\d*|\.\d+))([a-z]*)$/);
  if (!m) return null;
  if (m[2] && (kind !== 'money' || !(m[2] in UNITS))) return null;
  // Rounded so that 1.1m is 1,100,000 and not 1,100,000.0000000001.
  return Math.round(Number(m[1]) * (UNITS[m[2]] ?? 1) * 1e6) / 1e6;
}

export const tidyNumber = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 4 });

/** Tidies a number when the visitor leaves the box. Text that is not a number is left for them to fix. */
export function tidy(f: Field, text: string) {
  if (!isNumeric(f) || !text.trim()) return text;
  const n = parseNumber(text, f.kind);
  return n === null ? text : tidyNumber(n);
}

const MAX_MONEY = 1e12;

export function numberError(f: Field, text: string): string | null {
  const n = parseNumber(text, f.kind);
  if (n === null) return f.kind === 'money' ? 'Enter an amount, such as 500,000 or 500k.' : 'Enter a number.';
  const min = f.min ?? 0;
  const max = f.max ?? (f.kind === 'percent' ? 100 : MAX_MONEY);
  if (n < min) return min === 0 ? 'This cannot be below 0.' : `This must be at least ${tidyNumber(min)}.`;
  if (n > max) return `This cannot be more than ${tidyNumber(max)}${f.kind === 'percent' ? '%' : ''}.`;
  if (f.whole && !Number.isInteger(n)) return 'Enter a whole number.';
  return null;
}

export const rowKey = (index: number, id: string) => `row${index}-${id}`;

/** Parses the whole form and collects an error for every box that cannot be used. */
export function parseForm(fields: Field[], rowFields: Field[], state: FormState): { parsed: Parsed; errors: Errors } {
  const parsed: Parsed = { n: {}, s: {}, b: {}, rows: [] };
  const errors: Errors = {};
  const read = (f: Field, raw: string | boolean | undefined, key: string, into: { n: Parsed['n']; s: Parsed['s'] }) => {
    const text = typeof raw === 'string' ? raw : '';
    if (!isNumeric(f)) {
      into.s[f.id] = text;
      return;
    }
    const error = numberError(f, text);
    if (error) errors[key] = error;
    into.n[f.id] = parseNumber(text, f.kind) ?? 0;
  };
  for (const f of fields) {
    if (f.kind === 'check') parsed.b[f.id] = state.values[f.id] === true;
    else read(f, state.values[f.id], f.id, parsed);
  }
  state.rows.forEach((row, i) => {
    const out = { n: {}, s: {} };
    for (const f of rowFields) read(f, row[f.id], rowKey(i, f.id), out);
    parsed.rows.push(out);
  });
  return { parsed, errors };
}

export const initialValues = (fields: Field[]): Values =>
  Object.fromEntries(fields.map((f) => [f.id, f.initial ?? (f.kind === 'check' ? false : '')]));
