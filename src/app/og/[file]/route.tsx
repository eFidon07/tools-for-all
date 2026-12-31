import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';
import { guides } from '@/guides';
import { contents } from '@/tools';

// The picture shown when a page is shared on WhatsApp or social media: /og/loan-calculator.png
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => ['home', ...contents.map((c) => c.slug), ...guides.map((g) => g.slug)].map((name) => ({ file: `${name}.png` }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace('.png', '');
  const tool = contents.find((c) => c.slug === slug);
  const guide = guides.find((g) => g.slug === slug);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f0f6f3', color: '#17211d', padding: 80 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 38 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: '#0b6b4f', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginRight: 22 }}>
            <div style={{ width: 34, height: 6, borderRadius: 3, background: '#fff', marginBottom: 7 }} />
            <div style={{ width: 34, height: 6, borderRadius: 3, background: '#fff' }} />
          </div>
          {site.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: guide ? 68 : 84, lineHeight: 1.08, letterSpacing: -3 }}>{tool?.name ?? guide?.title ?? 'Do the sums. Sort the paperwork.'}</div>
          <div style={{ display: 'flex', fontSize: 36, marginTop: 26, color: '#56625c' }}>{tool?.short ?? guide?.short ?? 'Free tools for money, work and study, in your own currency.'}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
