const base = 'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45';
export const button = `${base} border-line bg-page text-ink not-disabled:hover:border-soft not-disabled:hover:bg-tint`;
export const primary = `${base} border-transparent bg-solid text-white not-disabled:hover:bg-solid-hover`;
export const input = 'mt-1.5 block min-h-11.5 w-full rounded-lg border border-edge bg-field px-3 py-2 text-base text-ink transition-colors placeholder:text-soft/80 hover:border-soft aria-invalid:border-danger';
export const panel = 'rounded-2xl bg-tint p-[clamp(20px,2.6vw,32px)] text-ink print:bg-transparent print:p-0';
