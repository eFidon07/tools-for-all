import type { Metadata } from 'next';
import { ToolLinks } from '@/components/ToolLinks';
import { h1, Yellow } from '@/components/Yellow';
import { site } from '@/lib/site';
import { contents } from '@/tools';

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <>
      <Yellow><h1 className={h1}>We could not find that page</h1><p className="text-[19px]">The link may be old or mistyped. Every tool is listed below.</p></Yellow>
      <div className="band py-10"><ToolLinks tools={contents} /></div>
    </>
  );
}
