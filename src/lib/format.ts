export const naira = (v: number) => (v < 0 ? '-' : '') + '₦' + Math.abs(Math.round(v)).toLocaleString('en-US');

export const money = (currency: string, v: number) =>
  (v < 0 ? '-' : '') + currency + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const percent = (v: number, digits = 1) => v.toFixed(digits) + '%';

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);

/** 2026-01-31 becomes 31 January 2026. */
export const longDate = (iso: string) =>
  iso ? new Date(iso + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

/** A local date as yyyy-mm-dd, some days from today. */
export function isoDate(daysAhead = 0, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysAhead);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
