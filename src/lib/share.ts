import type { FormState } from './fields';

/**
 * Puts a calculation in the part of a link after #. Browsers never send that part to a server,
 * so the figures reach only the people who are given the link.
 */
export function shareHash(state: FormState, cur: string) {
  const bytes = new TextEncoder().encode(JSON.stringify({ c: cur, values: state.values, rows: state.rows }));
  return '#s=' + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function readHash(hash: string): { c?: unknown; values?: unknown; rows?: unknown } | null {
  const m = hash.match(/^#s=([\w-]+)$/);
  if (!m) return null;
  try {
    const bytes = Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    return typeof data === 'object' && data ? data : null;
  } catch {
    return null;
  }
}
