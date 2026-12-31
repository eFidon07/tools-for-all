import { useSyncExternalStore } from 'react';
import { DEFAULT_CURRENCY, guessCurrency, isCurrency } from './currencies';
import type { Field, FormState, Values } from './fields';
import type { ToolDef } from './tool';

const PREFIX = 'tools:v1:';
const CURRENCY = 'currency';

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((f) => f());

export function readSaved(id: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + id) ?? 'null');
  } catch {
    return null;
  }
}
/** Returns false when the browser refused, because storage is full or blocked. */
export function writeSaved(id: string, data: unknown): boolean {
  try {
    localStorage.setItem(PREFIX + id, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export function removeSaved(id: string) {
  try {
    localStorage.removeItem(PREFIX + id);
  } catch {}
}
const savedKeys = () => Object.keys(localStorage).filter((k) => k.startsWith(PREFIX));
export function removeAllSaved() {
  try {
    savedKeys().forEach((k) => localStorage.removeItem(k));
  } catch {}
  changed();
}

// The currency for the whole site.
let guess: string | undefined;
function currentCurrency() {
  const saved = readSaved(CURRENCY);
  if (isCurrency(saved)) return saved;
  guess ??= guessCurrency(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');
  return guess;
}
export const setCurrency = (code: string) => {
  // Keep the choice for this visit even when nothing can be saved.
  if (!writeSaved(CURRENCY, code)) guess = code;
  changed();
};
export const useCurrency = () =>
  useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, currentCurrency, () => DEFAULT_CURRENCY);

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function fits(f: Field, v: unknown) {
  if (f.kind === 'check') return typeof v === 'boolean';
  if (typeof v !== 'string') return false;
  if (f.kind === 'select') return !f.options || !!f.adapt || Object.hasOwn(f.options, v);
  // Only pictures stored in the page itself. Never an outside address.
  if (f.kind === 'image') return v === '' || /^data:image\/(png|jpeg|webp);base64,[\w+/=]+$/.test(v);
  return true;
}
const pick = (fields: Field[], saved: Record<string, unknown>, start: Values): Values =>
  Object.fromEntries(fields.map((f) => [f.id, fits(f, saved[f.id]) ? (saved[f.id] as string | boolean) : start[f.id]]));

/** Saved or shared data may be old or damaged, so keep only what still fits. */
export function restore(tool: ToolDef, saved: unknown, start: FormState): FormState {
  if (!isObject(saved) || !isObject(saved.values)) return start;
  const rowFields = tool.rows?.fields;
  return {
    values: pick(tool.fields, saved.values, start.values),
    rows: rowFields && Array.isArray(saved.rows)
      ? saved.rows.filter(isObject).slice(0, 500).map((r) => pick(rowFields, r, Object.fromEntries(rowFields.map((f) => [f.id, f.initial ?? '']))) as Record<string, string>)
      : start.rows,
  };
}

export interface Doc {
  id: string;
  form: FormState;
}
export interface Shelf {
  current: string;
  docs: Doc[];
}
/** The saved documents of one tool. Always holds at least one. */
export function readShelf(tool: ToolDef, start: FormState): Shelf {
  const saved = readSaved(tool.id);
  const docs = (isObject(saved) && Array.isArray(saved.docs) ? saved.docs : [])
    .filter((d): d is Record<string, unknown> => isObject(d) && typeof d.id === 'string')
    .map((d) => ({ id: d.id as string, form: restore(tool, d.form, start) }));
  if (!docs.length) return { current: '1', docs: [{ id: '1', form: start }] };
  const current = (saved as Record<string, unknown>).current as string;
  return { current: docs.some((d) => d.id === current) ? current : docs[0].id, docs };
}
/** Adds a document to another tool's saved ones and makes it the open one. */
export function addToShelf(id: string, make: (saved: Values[]) => FormState): boolean {
  const saved = readSaved(id);
  const docs = (isObject(saved) && Array.isArray(saved.docs) ? saved.docs : []).filter((d) => isObject(d) && isObject(d.form) && isObject(d.form.values)) as unknown as Doc[];
  const next = String(Math.max(0, ...docs.map((d) => Number(d.id) || 0)) + 1);
  return writeSaved(id, { current: next, docs: [...docs, { id: next, form: make(docs.map((d) => d.form.values)) }] });
}

// Backup file.
const APP = 'tools-backup';
export function makeBackup(): string {
  const data = Object.fromEntries(savedKeys().map((k) => [k.slice(PREFIX.length), JSON.parse(localStorage.getItem(k)!)]));
  return JSON.stringify({ app: APP, version: 1, data });
}
/** Replaces everything saved with the backup. Returns how many tools it held, or null when the file is not a backup. */
export function restoreBackup(text: string, knownIds: string[]): number | null {
  let file: unknown;
  try {
    file = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObject(file) || file.app !== APP || !isObject(file.data)) return null;
  const entries = Object.entries(file.data).filter(([k, v]) => (k === CURRENCY ? isCurrency(v) : knownIds.includes(k) && isObject(v)));
  const before = savedKeys().map((k) => [k, localStorage.getItem(k)!] as const);
  before.forEach(([k]) => localStorage.removeItem(k));
  if (!entries.every(([k, v]) => writeSaved(k, v))) {
    savedKeys().forEach((k) => localStorage.removeItem(k));
    before.forEach(([k, v]) => localStorage.setItem(k, v));
    throw new Error('full');
  }
  changed();
  return entries.filter(([k]) => k !== CURRENCY).length;
}
