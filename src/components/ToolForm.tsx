'use client';
import { rowKey, type Errors, type FormState } from '@/lib/fields';
import { newRow, type ToolDef } from '@/lib/tool';
import { FieldInput } from './FieldInput';
import { button } from './ui';

interface Props {
  tool: ToolDef;
  state: FormState;
  errors: Errors;
  onChange: (state: FormState) => void;
  children?: React.ReactNode;
}

const COLUMNS: Record<string, string> = {
  invoice: 'grid-cols-2 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1.4fr)_auto]',
  cgpa: 'grid-cols-2 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto]',
  cv: 'grid-cols-2',
};

/** Boxes, repeating rows and buttons. Holds no data of its own. */
export function ToolForm({ tool, state, errors, onChange, children }: Props) {
  const rows = tool.rows;
  const setRow = (i: number, id: string, value: string) => onChange({ ...state, rows: state.rows.map((r, k) => (k === i ? { ...r, [id]: value } : r)) });
  const add = () => {
    const at = state.rows.length;
    onChange({ ...state, rows: [...state.rows, newRow(tool)] });
    requestAnimationFrame(() => document.getElementById(rowKey(at, rows!.fields[0].id))?.focus());
  };
  return (
    <form autoComplete="off" onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2 print:hidden">
      {tool.fields.map((f) => (
        <FieldInput key={f.id} id={f.id} field={f} value={state.values[f.id]} error={errors[f.id]} onChange={(v) => onChange({ ...state, values: { ...state.values, [f.id]: v } })} />
      ))}
      {rows && (
        <fieldset className="col-span-full min-w-0">
          <legend className="mb-2 text-lg font-bold">{rows.label}</legend>
          {state.rows.map((row, i) => (
            <div key={i} data-testid="row" className={`grid items-start gap-2.5 border-t border-line py-3 ${COLUMNS[tool.id] ?? 'grid-cols-2'}`}>
              {rows.fields.map((f, j) => (
                <FieldInput key={f.id} id={rowKey(i, f.id)} field={f} value={row[f.id] ?? ''} error={errors[rowKey(i, f.id)]} className={j === 0 ? 'max-sm:col-span-full' : ''} onChange={(v) => setRow(i, f.id, String(v))} />
              ))}
              <button type="button" className={`${button} justify-self-start sm:mt-6.5 px-2.5 text-sm`} aria-label={`Remove ${rows.noun} ${i + 1}`} onClick={() => onChange({ ...state, rows: state.rows.filter((_, k) => k !== i) })}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={button} onClick={add}>{rows.add}</button>
        </fieldset>
      )}
      <div className="col-span-full flex flex-wrap gap-2.5">{children}</div>
    </form>
  );
}
