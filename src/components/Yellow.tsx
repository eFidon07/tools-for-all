/** The yellow title band at the top of a page, under the double taxi stripe. */
export const Yellow = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <section className={`band on-yellow border-t-5 border-double border-coal bg-taxi py-[clamp(26px,4vw,56px)] text-coal ${className}`}>{children}</section>
);
export const h1 = 'mb-2 text-[clamp(34px,5.2vw,52px)] font-extrabold tracking-[-.015em]';
export const h2 = 'mb-3 text-[clamp(25px,3vw,34px)] font-bold';
