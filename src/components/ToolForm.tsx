'use client';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { rowKey, resolve, type Errors, type Field, type FormState } from '@/lib/fields';
import { symbol } from '@/lib/format';
import { newRow, type ToolDef } from '@/lib/tool';
import { FieldInput } from './FieldInput';
import { button } from './ui';

interface Props {
  tool: ToolDef;
  cur: string;
  state: FormState;
  errors: Errors;
  onChange: (state: FormState) => void;
  children?: React.ReactNode;
}

/** Boxes, repeating rows and buttons. Holds no data of its own. */
export function ToolForm({ tool, cur, state, errors, onChange, children }: Props) {
  const rows = tool.rows;
  const sign = symbol(cur);
  const fields = tool.fields.map((f) => resolve(f, state.values, sign)).filter((f) => !f.hidden);
  const more = fields.filter((f) => f.more);
  // Starts open when something in there was already changed. An error inside also opens it.
  const [open, setOpen] = useState(() => more.some((f) => state.values[f.id] !== (f.initial ?? (f.kind === 'check' ? false : ''))));
  const box = (f: Field) => (
    <FieldInput key={f.id} id={f.id} field={f} value={state.values[f.id]} error={errors[f.id]} onChange={(v) => onChange({ ...state, values: { ...state.values, [f.id]: v } })} />
  );
  const setRow = (i: number, id: string, value: string) => onChange({ ...state, rows: state.rows.map((r, k) => (k === i ? { ...r, [id]: value } : r)) });
  const add = () => {
    const at = state.rows.length;
    onChange({ ...state, rows: [...state.rows, newRow(tool)] });
    requestAnimationFrame(() => document.getElementById(rowKey(at, rows!.fields[0].id))?.focus());
  };
  return (
    <form autoComplete="off" onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2 print:hidden">
      {fields.filter((f) => !f.more).map(box)}
      {rows && (
        <fieldset className="col-span-full min-w-0">
          <legend className="mb-2 font-bold">{rows.label}</legend>
          {rows.hint && <p className="mb-3 text-sm text-soft">{rows.hint}</p>}
          {state.rows.map((row, i) => (
            <div key={i} data-testid="row" className={`grid items-start gap-3 border-t border-line py-4 ${rows.columns ?? 'grid-cols-2'}`}>
              {rows.fields.map((f, j) => (
                <FieldInput key={f.id} id={rowKey(i, f.id)} field={resolve(f, state.values, sign)} value={row[f.id] ?? ''} error={errors[rowKey(i, f.id)]} className={j === 0 ? 'max-sm:col-span-full' : ''} onChange={(v) => setRow(i, f.id, String(v))} />
              ))}
              <button type="button" className={`${button} justify-self-start sm:mt-6.5 px-2.5 text-sm`} aria-label={`Remove ${rows.noun} ${i + 1}`} onClick={() => onChange({ ...state, rows: state.rows.filter((_, k) => k !== i) })}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={button} onClick={add}>{rows.add}</button>
        </fieldset>
      )}
      {more.length > 0 && (
        <details open={open || more.some((f) => errors[f.id])} onToggle={(e) => setOpen(e.currentTarget.open)} className="col-span-full border-t border-line">
          <summary className="flex min-h-12 cursor-pointer items-center gap-1 text-[15px] font-semibold text-accent">More options<ChevronDown aria-hidden size={18} className="transition-transform in-open:rotate-180" /></summary>
          <div className="grid grid-cols-1 items-start gap-4 pt-2 pb-4 min-[480px]:grid-cols-2">{more.map(box)}</div>
        </details>
      )}
      <div className="col-span-full flex flex-wrap gap-2.5">{children}</div>
    </form>
  );
}
