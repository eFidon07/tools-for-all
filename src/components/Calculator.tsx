'use client';
import { useState } from 'react';
import { resolve, type FormState } from '@/lib/fields';
import { isCurrency } from '@/lib/currencies';
import { symbol } from '@/lib/format';
import { readHash } from '@/lib/share';
import { readSaved, removeSaved, restore, useCurrency, writeSaved } from '@/lib/storage';
import { evaluate, newRow, sampleState, type CalculatorDef } from '@/lib/tool';
import { useAnnouncement, useInBrowser } from './hooks';
import { ShareButtons } from './ShareButtons';
import { ToolForm } from './ToolForm';
import { button, panel } from './ui';

interface Opening {
  /** null shows the sample figures. */
  form: FormState | null;
  shared: boolean;
  sharedCurrency?: string;
}

function opening(tool: CalculatorDef): Opening {
  const start = sampleState(tool);
  const link = readHash(location.hash);
  if (link) {
    const form = restore(tool, link, start);
    if (form !== start) return { form, shared: true, sharedCurrency: isCurrency(link.c) ? link.c : undefined };
  }
  const form = restore(tool, readSaved(tool.id), start);
  return { form: form === start ? null : form, shared: false };
}

export function Calculator({ tool }: { tool: CalculatorDef }) {
  const live = useInBrowser();
  const [visit, setVisit] = useState(0);
  const leaveShared = () => {
    history.replaceState(history.state, '', location.pathname);
    setVisit(visit + 1);
  };
  return <Inner key={`${live}${visit}`} tool={tool} start={live ? opening(tool) : { form: null, shared: false }} leaveShared={leaveShared} />;
}

function Inner({ tool, start, leaveShared }: { tool: CalculatorDef; start: Opening; leaveShared: () => void }) {
  const siteCurrency = useCurrency();
  const [openedWith] = useState(siteCurrency);
  const [form, setForm] = useState(start.form);
  const [undo, setUndo] = useState<FormState | null>(null);

  // A shared link keeps its own currency until the visitor picks another.
  const site = start.sharedCurrency && siteCurrency === openedWith ? start.sharedCurrency : siteCurrency;
  const cur = tool.currency ?? site;
  const state = form ?? sampleState(tool, cur);
  const { parsed, errors } = evaluate(tool, state, cur);
  const broken = Object.keys(errors).length > 0;
  const headline = broken ? '' : tool.headline(parsed);
  const said = useAnnouncement(broken ? 'Check the highlighted boxes.' : headline);

  const change = (next: FormState | null) => {
    setForm(next);
    setUndo(null);
    // Someone else's figures never replace the visitor's own.
    if (start.shared) return;
    if (next) writeSaved(tool.id, next);
    else removeSaved(tool.id);
  };
  const replace = (next: FormState | null) => {
    change(next);
    setUndo(form);
  };

  return (
    <>
      <div>
        {start.shared && (
          <div className="mb-6 rounded-lg bg-tint px-4 py-3 text-[15px] print:hidden">
            <p className="mb-2">You are looking at shared figures. You can change them, but nothing here is saved.</p>
            <button type="button" className={button} onClick={leaveShared}>Use my own figures</button>
          </div>
        )}
        <ToolForm tool={tool} cur={cur} state={state} errors={errors} onChange={change}>
          <button type="button" className={button} onClick={() => replace(null)}>Reset to example</button>
          {tool.rows && <button type="button" className={button} onClick={() => replace({ ...state, rows: [newRow(tool)] })}>Clear list</button>}
          {undo && <button type="button" className={button} onClick={() => change(undo)}>Undo</button>}
        </ToolForm>
      </div>
      <div className="md:sticky md:top-6">
        <div id="result" className={panel}>
          {broken ? <p className="font-semibold">Check the highlighted boxes to see your result.</p> : <tool.Result p={parsed} />}
        </div>
        <p role="status" className="sr-only">{said}</p>
        <div className="mt-3.5 print:hidden">
          <div className="flex flex-wrap gap-2.5">
            <button type="button" className={button} disabled={broken} onClick={() => window.print()}>Print or save as PDF</button>
            <ShareButtons state={state} cur={cur} headline={headline} disabled={broken} />
          </div>
          <p className="mt-2 text-sm text-soft">
            {start.shared ? 'Shared links hold the figures typed in them.' : 'It opens with sample figures. Yours are remembered on this device only. A shared link holds the figures you typed.'}
          </p>
        </div>
        <dl className="mt-6 hidden text-sm print:block">
          {tool.fields.map((f) => resolve(f, state.values, symbol(cur))).filter((f) => !f.hidden).map((f) => {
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
              <dt>{tool.rows!.noun} {i + 1}</dt>
              <dd>{tool.rows!.fields.map((f) => `${resolve(f, state.values, symbol(cur)).label}: ${r[f.id] || '-'}`).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
