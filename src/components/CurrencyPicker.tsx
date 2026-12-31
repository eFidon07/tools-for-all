'use client';
import { CURRENCIES } from '@/lib/currencies';
import { setCurrency, useCurrency } from '@/lib/storage';

/** Sets the currency for the whole site. */
export function CurrencyPicker() {
  const cur = useCurrency();
  return (
    <label className="relative inline-flex min-h-10 items-center rounded-lg border border-line text-sm font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent hover:bg-tint">
      <span className="sr-only">Currency</span>
      <span aria-hidden className="py-2 pr-7 pl-3">{cur}</span>
      <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute right-2 size-4 fill-none stroke-current stroke-2"><path d="m6 9 6 6 6-6" /></svg>
      <select value={cur} onChange={(e) => setCurrency(e.target.value)} className="absolute inset-0 w-full cursor-pointer appearance-none bg-page text-base opacity-0">
        {Object.entries(CURRENCIES).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
    </label>
  );
}
