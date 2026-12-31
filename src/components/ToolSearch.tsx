'use client';
import { useState, type ReactNode } from 'react';
import { input } from './ui';

interface Entry {
  id: string;
  /** Everything a search can match. */
  words: string;
  link: ReactNode;
}

/** Search box on the homepage. The full list below it is shown until something is typed. */
export function ToolSearch({ entries, children }: { entries: Entry[]; children: ReactNode }) {
  const [text, setText] = useState('');
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const found = entries.filter((e) => words.every((w) => e.words.includes(w)));
  return (
    <>
      <div className="band pb-12">
        <label htmlFor="search" className="block text-sm font-semibold">Find a tool</label>
        <input id="search" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Try invoice, loan or CV" autoComplete="off" className={`${input} max-w-xl`} />
        <p role="status" className="sr-only">{words.length ? `${found.length} found` : ''}</p>
        {words.length > 0 && (found.length
          ? <ul data-testid="found" className="-mx-3 mt-6 grid gap-x-4 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">{found.map((e) => <li key={e.id}>{e.link}</li>)}</ul>
          : <p className="mt-6">Nothing matches “{text}”. Try a shorter word.</p>)}
      </div>
      <div hidden={words.length > 0}>{children}</div>
    </>
  );
}
