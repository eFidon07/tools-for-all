import { ImageResponse } from 'next/og';

// Home screen icons: /icons/192.png
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => ['180', '192', '512'].map((size) => ({ file: `${size}.png` }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const size = parseInt((await params).file);
  const bar = { width: size * 0.46, height: size * 0.09, borderRadius: size, background: '#fff' };
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0b6b4f' }}>
        <div style={{ ...bar, marginBottom: size * 0.1 }} />
        <div style={bar} />
      </div>
    ),
    { width: size, height: size },
  );
}
