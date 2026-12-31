import type { Metadata } from 'next';
import { ToolLinks } from '@/components/ToolLinks';
import { h1, lead, PageHeader } from '@/components/PageHeader';
import { site } from '@/lib/site';
import { contents } from '@/tools';

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <>
      <PageHeader><h1 className={h1}>We could not find that page</h1><p className={lead}>The link may be old or mistyped. Every tool is listed below.</p></PageHeader>
      <div className="band pt-8 pb-20"><ToolLinks tools={contents} /></div>
    </>
  );
}
