'use client';
import { useRef, useState } from 'react';
import type { FormState } from '@/lib/fields';
import { readSaved, restore, writeSaved } from '@/lib/storage';
import { blankDocument, documentSample, evaluate, isUntouched, missing, type DocumentDef } from '@/lib/tool';
import { useAnnouncement, useInBrowser } from './hooks';
import { ToolForm } from './ToolForm';
import { button, input, primary } from './ui';

interface Doc {
  id: string;
  form: FormState;
}
interface Shelf {
  current: string;
  docs: Doc[];
}

function load(tool: DocumentDef): Shelf {
  const start = blankDocument(tool, true);
  const saved = readSaved(tool.id) as Partial<Shelf> | null;
  const docs = (Array.isArray(saved?.docs) ? saved.docs : [])
    .filter((d) => d && typeof d.id === 'string')
    .map((d) => ({ id: d.id, form: restore(tool, d.form, start) }));
  if (!docs.length) return { current: '1', docs: [{ id: '1', form: start }] };
  return { current: docs.some((d) => d.id === saved!.current) ? saved!.current! : docs[0].id, docs };
}

export function DocumentTool({ tool }: { tool: DocumentDef }) {
  const live = useInBrowser();
  return <Inner key={String(live)} tool={tool} initial={live ? load(tool) : { current: '1', docs: [{ id: '1', form: blankDocument(tool, false) }] }} />;
}

function Inner({ tool, initial }: { tool: DocumentDef; initial: Shelf }) {
  const [shelf, setShelf] = useState(initial);
  const [undo, setUndo] = useState<Shelf | null>(null);
  const [copied, setCopied] = useState('Copy text');
  const paper = useRef<HTMLDivElement>(null);

  const state = shelf.docs.find((d) => d.id === shelf.current)!.form;
  const untouched = isUntouched(tool, state);
  const { parsed, errors } = evaluate(tool, untouched ? documentSample(tool, state) : state);
  const broken = Object.keys(errors).length > 0;
  const gaps = untouched || broken ? [] : missing(tool, state);
  const said = useAnnouncement(untouched ? '' : broken ? 'Check the highlighted boxes.' : tool.headline(parsed));

  const change = (next: Shelf, before: Shelf | null = null) => {
    setShelf(next);
    setUndo(before);
    writeSaved(tool.id, next);
  };
  const setForm = (form: FormState, before: Shelf | null = null) =>
    change({ ...shelf, docs: shelf.docs.map((d) => (d.id === shelf.current ? { ...d, form } : d)) }, before);

  const startNew = () => {
    const fresh = blankDocument(tool, true);
    const form: FormState =
      tool.keep === 'all' ? state
      : {
          rows: fresh.rows,
          values: { ...fresh.values, ...Object.fromEntries(tool.keep.map((id) => [id, state.values[id]])), ...tool.next?.(shelf.docs.map((d) => d.form.values)) },
        };
    const id = String(Math.max(...shelf.docs.map((d) => Number(d.id) || 0)) + 1);
    change({ current: id, docs: [...shelf.docs, { id, form }] });
  };
  const remove = () => {
    const docs = shelf.docs.filter((d) => d.id !== shelf.current);
    change({ current: docs[docs.length - 1].id, docs }, shelf);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(paper.current!.innerText);
      setCopied('Copied');
    } catch {
      setCopied('Select the text to copy it');
    }
    setTimeout(() => setCopied('Copy text'), 2000);
  };

  return (
    <>
      <div>
        {(!untouched || shelf.docs.length > 1) && (
          <div className="mb-6 flex flex-wrap items-end gap-2.5 border-b border-line pb-6 print:hidden">
            <label className="grow text-sm font-semibold">
              Your saved {tool.noun}s
              <select className={input} value={shelf.current} onChange={(e) => change({ ...shelf, current: e.target.value })}>
                {shelf.docs.map((d) => <option key={d.id} value={d.id}>{tool.docLabel(d.form.values)}</option>)}
              </select>
            </label>
            <button type="button" className={button} onClick={startNew}>{tool.keep === 'all' ? `Copy to a new ${tool.noun}` : `New ${tool.noun}`}</button>
            {shelf.docs.length > 1 && <button type="button" className={button} onClick={remove}>Delete this {tool.noun}</button>}
          </div>
        )}
        <ToolForm tool={tool} state={state} errors={untouched ? {} : errors} onChange={(form) => setForm(form)}>
          <button type="button" className={button} disabled={untouched} onClick={() => setForm(blankDocument(tool, true), shelf)}>Clear all</button>
          {undo && <button type="button" className={button} onClick={() => change(undo)}>Undo</button>}
        </ToolForm>
      </div>
      <div>
        {untouched && <p className="mb-3 rounded-lg bg-tint px-4 py-3 text-[15px] font-medium print:hidden">This is a sample. Start typing and it becomes yours.</p>}
        <div id="result" ref={paper} data-sample={untouched || undefined} className="relative rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgb(0_0_0/.04),0_8px_24px_rgb(0_0_0/.05)] print:shadow-none p-[clamp(18px,3vw,36px)] text-[15px] text-[#17211d] wrap-anywhere print:border-0 print:p-0">
          {untouched && <p className="mb-3 inline-block rounded-md border border-[#838e88] px-2 py-0.5 text-xs font-bold tracking-wide">SAMPLE</p>}
          {broken ? <p className="font-semibold">Check the highlighted boxes to see your {tool.noun}.</p> : <tool.Result p={parsed} />}
        </div>
        <p role="status" className="sr-only">{said}</p>
        <div className="mt-3.5 print:hidden">
          {gaps.length > 0 && <p data-testid="missing" className="mb-3 text-[15px]"><b>Still to fill in:</b> {gaps.join(', ')}.</p>}
          <div className="flex flex-wrap gap-2.5">
            <button type="button" className={primary} disabled={untouched || broken} onClick={() => window.print()}>Print or save as PDF</button>
            <button type="button" className={button} disabled={untouched || broken} onClick={copy}>{copied}</button>
          </div>
          <p className="mt-2 text-sm text-soft">What you type is saved on this device only.</p>
        </div>
      </div>
    </>
  );
}
