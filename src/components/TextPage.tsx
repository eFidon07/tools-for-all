import { h1, PageHeader } from './PageHeader';

export const TextPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <>
    <PageHeader><h1 className={h1}>{title}</h1></PageHeader>
    <div className="band pt-6 pb-20 [&_a]:text-accent [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_p]:mb-4 [&_p]:max-w-[66ch]">{children}</div>
  </>
);
