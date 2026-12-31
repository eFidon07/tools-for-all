export type Kind = 'money' | 'percent' | 'number' | 'text' | 'area' | 'check' | 'date' | 'select' | 'image';

export interface Field {
  id: string;
  /** {cur} becomes the symbol of the chosen currency. */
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
  hidden?: boolean;
  /** Changes that depend on the rest of the form, such as a different label or list of grades. */
  adapt?: (v: Values) => Partial<Field>;
}

export type Values = Record<string, string | boolean>;
export interface FormState {
  values: Values;
  rows: Record<string, string>[];
}
export type Errors = Record<string, string>;

/** Form text turned into usable values. n: numbers, s: text, b: ticks. */
export interface Parsed {
  /** Currency code. */
  cur: string;
  n: Record<string, number>;
  s: Record<string, string>;
  b: Record<string, boolean>;
  rows: { n: Record<string, number>; s: Record<string, string> }[];
}

const NUMERIC: Kind[] = ['money', 'percent', 'number'];
export const isNumeric = (f: Field) => NUMERIC.includes(f.kind);

/** The field as it applies to this form right now. */
export function resolve(f: Field, v: Values, currencySymbol: string): Field {
  const now = f.adapt ? { ...f, ...f.adapt(v) } : f;
  return { ...now, label: now.label.replace('{cur}', currencySymbol), hint: now.hint?.replace('{cur}', currencySymbol) };
}

const UNITS: Record<string, number> = { k: 1e3, thousand: 1e3, lakh: 1e5, lac: 1e5, m: 1e6, million: 1e6, crore: 1e7, cr: 1e7, b: 1e9, bn: 1e9, billion: 1e9 };

/**
 * Removes thousands separators in the styles used around the world: 1,234.50, 1.234,50, 1 234, 12,34,567.
 * Returns null for something like "500,00", which is 500 to some people and a half-edited 50,000 to others.
 */
function plainDigits(t: string): string | null {
  const s = t.replace(/[\s\u00a0\u202f'’]/g, '');
  const commas = s.split(',').length - 1;
  const dots = s.split('.').length - 1;
  if (dots > 1) {
    const [head, ...rest] = s.split(',');
    if (rest.length > 1 || !/^-?\d{1,3}(\.\d{3})+$/.test(head)) return null;
    return head.replace(/\./g, '') + (rest.length ? `.${rest[0]}` : '');
  }
  if (dots === 1 && commas === 1 && s.indexOf('.') < s.indexOf(',')) return !/\.\d{3},/.test(s) ? null : s.replace('.', '').replace(',', '.');
  if (dots === 0 && commas === 1 && /,\d{1,2}(?!\d)/.test(s)) return null;
  return s.replace(/,/g, '');
}

/**
 * Reads what people really type: "500,000", "₦500k", "1.2m", "7.5%".
 * Blank counts as 0. Returns null when it is not a number, rather than guessing.
 */
export function parseNumber(text: string, kind: Kind = 'money'): number | null {
  const digits = plainDigits(text.trim().toLowerCase());
  if (digits === null) return null;
  let t = digits;
  if (!t) return 0;
  // A currency sign or code in front: $, ₦, USD, GH₵, kr.
  if (kind === 'money') t = t.replace(/^(-?)[a-z]{0,3}\p{Sc}?(?=[\d.])/u, '$1');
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
  if (n === null && /^\D*\d+,\d{1,2}\D*$/.test(text)) return 'Use a full stop for decimals, such as 1.50, and leave out the comma.';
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
export function parseForm(fields: Field[], rowFields: Field[], state: FormState, cur: string): { parsed: Parsed; errors: Errors } {
  const parsed: Parsed = { cur, n: {}, s: {}, b: {}, rows: [] };
  const errors: Errors = {};
  const read = (f: Field, raw: string | boolean | undefined, key: string, into: { n: Parsed['n']; s: Parsed['s'] }) => {
    const text = typeof raw === 'string' ? raw : '';
    if (!isNumeric(f)) {
      into.s[f.id] = text;
      return;
    }
    const error = numberError(f, text);
    if (error && !f.hidden) errors[key] = error;
    into.n[f.id] = parseNumber(text, f.kind) ?? 0;
  };
  for (const raw of fields) {
    const f = raw.adapt ? { ...raw, ...raw.adapt(state.values) } : raw;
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
