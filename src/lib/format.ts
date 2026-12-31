const cache = new Map<string, Intl.NumberFormat>();
function formatter(code: string, whole: boolean) {
  const key = code + whole;
  let f = cache.get(key);
  if (!f) {
    f = new Intl.NumberFormat('en-US', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol', ...(whole && { minimumFractionDigits: 0, maximumFractionDigits: 0 }) });
    cache.set(key, f);
  }
  return f;
}
const noMinusZero = (v: number) => (Math.abs(v) < 1e-9 ? 0 : v);

/** Exact, with the cents the currency uses: $1,200.00, ¥1,200. */
export const money = (code: string, v: number) => formatter(code, false).format(noMinusZero(v));
/** Rounded to whole units, for yearly and monthly figures. */
export const whole = (code: string, v: number) => formatter(code, true).format(noMinusZero(Math.round(v)));
export const naira = (v: number) => whole('NGN', v);
export const symbol = (code: string) => formatter(code, true).formatToParts(0).find((p) => p.type === 'currency')!.value;
/** How many decimals the currency has: 2 for dollars, 0 for yen, 3 for Kuwaiti dinar. */
export const decimals = (code: string) => formatter(code, false).resolvedOptions().maximumFractionDigits ?? 2;

export const percent = (v: number, digits = 1) => v.toFixed(digits) + '%';

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const count = (v: number, digits = 0) => v.toLocaleString('en-US', { maximumFractionDigits: digits });

/** 27 becomes "2 years 3 months". */
export function duration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && plural(y, 'year'), (m || !y) && plural(m, 'month')].filter(Boolean).join(' ');
}

export const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);

/** 2026-01-31 becomes 31 January 2026, which reads the same everywhere. */
export const longDate = (iso: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(iso + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

/** A local date as yyyy-mm-dd, some days from today. */
export function isoDate(daysAhead = 0, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysAhead);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
