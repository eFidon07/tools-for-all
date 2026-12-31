import type { Field, FormState, Values } from './fields';
import type { ToolDef } from './tool';

const PREFIX = 'tools:v1:';

export function readSaved(id: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + id) ?? 'null');
  } catch {
    return null;
  }
}
export function writeSaved(id: string, data: unknown) {
  try {
    localStorage.setItem(PREFIX + id, JSON.stringify(data));
  } catch {
    // Storage can be full or blocked. The tools still work, they just do not remember.
  }
}
export function removeSaved(id: string) {
  try {
    localStorage.removeItem(PREFIX + id);
  } catch {}
}
export function removeAllSaved() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k));
  } catch {}
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function pick(fields: Field[], saved: Record<string, unknown>, start: Values): Values {
  return Object.fromEntries(
    fields.map((f) => {
      const v = saved[f.id];
      const ok = f.kind === 'check' ? typeof v === 'boolean' : typeof v === 'string' && (f.kind !== 'select' || v in f.options!);
      return [f.id, ok ? (v as string | boolean) : start[f.id]];
    }),
  );
}

/** Saved data may come from an older version of a tool, so keep only what still fits. */
export function restore(tool: ToolDef, saved: unknown, start: FormState): FormState {
  if (!isObject(saved) || !isObject(saved.values)) return start;
  const rowFields = tool.rows?.fields;
  return {
    values: pick(tool.fields, saved.values, start.values),
    rows: rowFields && Array.isArray(saved.rows)
      ? saved.rows.filter(isObject).map((r) => pick(rowFields, r, Object.fromEntries(rowFields.map((f) => [f.id, f.initial ?? '']))) as Record<string, string>)
      : start.rows,
  };
}
