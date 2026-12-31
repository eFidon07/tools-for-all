'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import type { FormState } from '@/lib/fields';
import { addToShelf, readShelf, useCurrency, writeSaved, type Shelf } from '@/lib/storage';
import { blankDocument, currencyOf, documentSample, evaluate, isUntouched, missing, type DocumentDef } from '@/lib/tool';
import { useAnnouncement, useInBrowser } from './hooks';
import { ToolForm } from './ToolForm';
import { button, input, primary } from './ui';

export function DocumentTool({ tool }: { tool: DocumentDef }) {
  const live = useInBrowser();
  const cur = useCurrency();
  const start = blankDocument(tool, live, cur);
  return <Inner key={String(live)} tool={tool} site={cur} initial={live ? readShelf(tool, start) : { current: '1', docs: [{ id: '1', form: start }] }} />;
}

function Inner({ tool, site, initial }: { tool: DocumentDef; site: string; initial: Shelf }) {
  const [shelf, setShelf] = useState(initial);
  const [undo, setUndo] = useState<Shelf | null>(null);
  const [unsaved, setUnsaved] = useState(false);
  const router = useRouter();
  const [copied, setCopied] = useState('Copy text');
  const paper = useRef<HTMLDivElement>(null);

  const state = shelf.docs.find((d) => d.id === shelf.current)!.form;
  const untouched = isUntouched(tool, state);
  // An empty document follows the currency chosen for the site.
  const [lastSite, setLastSite] = useState(site);
  if (site !== lastSite) {
    setLastSite(site);
    if (untouched && 'cur' in state.values) {
      setShelf({ ...shelf, docs: shelf.docs.map((d) => (d.id === shelf.current ? { ...d, form: { ...state, values: { ...state.values, cur: site } } } : d)) });
    }
  }
  const cur = currencyOf(tool, state, site);
  const { parsed, errors } = evaluate(tool, untouched ? documentSample(tool, state) : state, site);
  const broken = Object.keys(errors).length > 0;
  const gaps = untouched || broken ? [] : missing(tool, state);
  const said = useAnnouncement(untouched ? '' : broken ? 'Check the highlighted boxes.' : tool.headline(parsed));

  const change = (next: Shelf, before: Shelf | null = null) => {
    setShelf(next);
    setUndo(before);
    setUnsaved(!writeSaved(tool.id, next));
  };
  const setForm = (form: FormState, before: Shelf | null = null) =>
    change({ ...shelf, docs: shelf.docs.map((d) => (d.id === shelf.current ? { ...d, form } : d)) }, before);

  const startNew = () => {
    const fresh = blankDocument(tool, true, site);
    const form: FormState =
      tool.keep === 'all' ? state
      : {
          rows: tool.keepRows ? state.rows : fresh.rows,
          values: { ...fresh.values, ...Object.fromEntries(tool.keep.map((id) => [id, state.values[id]])), ...tool.next?.(shelf.docs.map((d) => d.form.values)) },
        };
    const id = String(Math.max(...shelf.docs.map((d) => Number(d.id) || 0)) + 1);
    change({ current: id, docs: [...shelf.docs, { id, form }] });
  };
  const remove = () => {
    const docs = shelf.docs.filter((d) => d.id !== shelf.current);
    change({ current: docs[docs.length - 1].id, docs }, shelf);
  };
  const convert = () => {
    const c = tool.convert!;
    if (addToShelf(c.to, (all) => c.make(parsed, state, all))) router.push(c.path);
    else setUnsaved(true);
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
        <ToolForm tool={tool} cur={cur} state={state} errors={untouched ? {} : errors} onChange={(form) => setForm(form)}>
          <button type="button" className={button} disabled={untouched} onClick={() => setForm(blankDocument(tool, true, site), shelf)}>Clear all</button>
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
            {tool.convert && <button type="button" className={button} disabled={untouched || broken} onClick={convert}>{tool.convert.label}</button>}
          </div>
          {unsaved
            ? <p role="alert" className="mt-2 text-sm font-semibold text-danger">Your browser could not save this. Print it before you leave, and delete old documents or logos to free up space.</p>
            : <p className="mt-2 text-sm text-soft">What you type is saved on this device only. <Link href="/your-data" className="underline">Back it up</Link></p>}
        </div>
      </div>
    </>
  );
}
