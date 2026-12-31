'use client';
import { useState } from 'react';
import type { FormState } from '@/lib/fields';
import { readSaved, removeSaved, restore, writeSaved } from '@/lib/storage';
import { evaluate, sampleState, type CalculatorDef } from '@/lib/tool';
import { useAnnouncement, useInBrowser } from './hooks';
import { ToolForm } from './ToolForm';
import { button, panel } from './ui';

export function Calculator({ tool }: { tool: CalculatorDef }) {
  const live = useInBrowser();
  const start = sampleState(tool);
  return <Inner key={String(live)} tool={tool} initial={live ? restore(tool, readSaved(tool.id), start) : start} />;
}

function Inner({ tool, initial }: { tool: CalculatorDef; initial: FormState }) {
  const [state, setState] = useState(initial);
  const [undo, setUndo] = useState<FormState | null>(null);
  const { parsed, errors } = evaluate(tool, state);
  const broken = Object.keys(errors).length > 0;
  const said = useAnnouncement(broken ? 'Check the highlighted boxes.' : tool.headline(parsed));

  const change = (next: FormState) => {
    setState(next);
    setUndo(null);
    writeSaved(tool.id, next);
  };
  const replace = (next: FormState) => {
    change(next);
    setUndo(state);
  };

  return (
    <>
      <ToolForm tool={tool} state={state} errors={errors} onChange={change}>
        <button type="button" className={button} onClick={() => { replace(sampleState(tool)); removeSaved(tool.id); }}>Reset to example</button>
        {tool.rows && <button type="button" className={button} onClick={() => replace({ ...sampleState(tool), rows: [Object.fromEntries(tool.rows!.fields.map((f) => [f.id, String(f.initial ?? '')]))] })}>Clear all</button>}
        {undo && <button type="button" className={button} onClick={() => change(undo)}>Undo</button>}
      </ToolForm>
      <div className="md:sticky md:top-6">
        <div id="result" className={panel}>
          {broken ? <p className="font-semibold">Check the highlighted boxes to see your result.</p> : <tool.Result p={parsed} />}
        </div>
        <p role="status" className="sr-only">{said}</p>
        <div className="mt-3.5 print:hidden">
          <button type="button" className={button} disabled={broken} onClick={() => window.print()}>Print or save as PDF</button>
          <p className="mt-2 text-sm text-soft">It opens with sample figures. Yours are remembered on this device only.</p>
        </div>
        <dl className="mt-6 hidden text-sm print:block">
          {tool.fields.map((f) => {
            const v = state.values[f.id];
            return (
              <div key={f.id} className="flex justify-between gap-4 border-t border-line py-1">
                <dt>{f.label}</dt>
                <dd>{typeof v === 'boolean' ? (v ? 'Yes' : 'No') : (f.options?.[v] ?? (v || '0'))}</dd>
              </div>
            );
          })}
          {state.rows.map((r, i) => (
            <div key={i} className="flex justify-between gap-4 border-t border-line py-1">
              <dt>{r[tool.rows!.fields[0].id] || `${tool.rows!.label} ${i + 1}`}</dt>
              <dd>{tool.rows!.fields.slice(1).map((f) => `${f.label}: ${r[f.id]}`).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
