'use client';
import { useState } from 'react';
import { parseNumber, tidyNumber, type FormState } from '@/lib/fields';
import { readSaved, removeSaved, restore, writeSaved } from '@/lib/storage';
import { evaluate, sampleState } from '@/lib/tool';
import { PayeSummary, tool } from '@/tools/paye/tool';
import { FieldInput } from './FieldInput';
import { useAnnouncement, useInBrowser } from './hooks';
import { button } from './ui';

/** The short salary form on the homepage. It shares its saved figures with the full calculator. */
export function HomePaye() {
  const live = useInBrowser();
  const start = sampleState(tool);
  const saved = live ? restore(tool, readSaved(tool.id), start) : start;
  return <Inner key={String(live)} initial={monthly(saved)} />;
}

function monthly(state: FormState): FormState {
  if (state.values.period !== 'year') return state;
  const year = parseNumber(String(state.values.gross));
  return { ...state, values: { ...state.values, period: 'month', gross: year === null ? state.values.gross : tidyNumber(year / 12) } };
}

function Inner({ initial }: { initial: FormState }) {
  const [state, setState] = useState(initial);
  const { parsed, errors } = evaluate(tool, state);
  const broken = Object.keys(errors).length > 0;
  const said = useAnnouncement(broken ? 'Check the highlighted boxes.' : tool.headline(parsed));
  const change = (id: string, value: string | boolean) => {
    const next = { ...state, values: { ...state.values, [id]: value } };
    setState(next);
    writeSaved(tool.id, next);
  };
  const box = (id: string, label: string) => (
    <FieldInput id={id} field={{ ...tool.fields.find((f) => f.id === id)!, label, hint: undefined }} value={state.values[id]} error={errors[id]} onChange={(v) => change(id, v)} />
  );
  return (
    <div className="rounded-2xl border border-line bg-page p-[clamp(20px,2.6vw,32px)] shadow-[0_1px_2px_rgb(0_0_0/.04),0_16px_40px_rgb(0_0_0/.06)]">
      <form autoComplete="off" onSubmit={(e) => e.preventDefault()} className="grid grid-cols-2 items-start gap-4">
        {box('gross', 'Monthly gross (₦)')}
        {box('rent', 'Yearly rent (₦)')}
      </form>
      <div id="result" className="mt-6">
        {broken
          ? <p className="font-semibold">{errors.gross || errors.rent ? 'Check the highlighted boxes to see your pay.' : 'Something in the full calculator needs fixing. Open it, or reset here.'}</p>
          : <PayeSummary p={parsed} />}
      </div>
      <p role="status" className="sr-only">{said}</p>
      <button type="button" className={button} onClick={() => { setState(sampleState(tool)); removeSaved(tool.id); }}>Reset to example</button>
      <p className="mt-2 text-sm text-soft">Opens with sample figures. Yours carry over to the full calculator and stay on this device.</p>
    </div>
  );
}
