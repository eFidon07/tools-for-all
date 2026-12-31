import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';
import { contents } from '@/tools';

// The picture shown when a page is shared on WhatsApp or social media: /og/paye-calculator.png
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => ['home', ...contents.map((c) => c.slug)].map((name) => ({ file: `${name}.png` }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace('.png', '');
  const tool = contents.find((c) => c.slug === slug);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#ffc21a', color: '#17150e', padding: 72 }}>
        <div style={{ display: 'flex', fontSize: 40 }}>{site.name}</div>
        <div style={{ display: 'flex', height: 8, background: '#17150e', marginTop: 24 }} />
        <div style={{ display: 'flex', height: 8, background: '#17150e', marginTop: 10 }} />
        <div style={{ display: 'flex', fontSize: 88, lineHeight: 1.05, marginTop: 56, letterSpacing: -2 }}>{tool?.name ?? 'Free calculators for Nigeria'}</div>
        <div style={{ display: 'flex', fontSize: 38, marginTop: 28 }}>{tool?.short ?? 'Pay, rent, loans, freelance work, school and CVs.'}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
