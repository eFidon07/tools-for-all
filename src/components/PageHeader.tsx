/** The title area at the top of every page except the homepage. */
export const PageHeader = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`band pt-8 pb-2 md:pt-12 ${className}`}>{children}</div>
);
export const h1 = 'text-[clamp(30px,4vw,42px)] font-bold tracking-[-.02em]';
export const h2 = 'text-2xl font-bold tracking-[-.015em]';
export const lead = 'mt-3 max-w-[58ch] text-lg text-soft';
