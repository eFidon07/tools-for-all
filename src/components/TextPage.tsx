import { h1, Yellow } from './Yellow';

export const TextPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <>
    <Yellow><h1 className={h1}>{title}</h1></Yellow>
    <div className="band py-[clamp(34px,5vw,68px)] [&_a]:text-link [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:mb-4 [&_p]:max-w-[66ch]">{children}</div>
  </>
);
