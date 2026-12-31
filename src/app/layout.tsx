import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import '@fontsource-variable/archivo/wght.css';
import { site } from '@/lib/site';
import { groups } from '@/tools';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  other: site.adsenseClient ? { 'google-adsense-account': site.adsenseClient } : undefined,
};
export const viewport: Viewport = { themeColor: '#ffc21a' };

const link = 'inline-flex min-h-11 items-center hover:underline';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <head>
        {site.adsenseClient ? <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`} crossOrigin="anonymous" /> : null}
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3 focus:text-coal">Skip to the page</a>
        <header className="band on-yellow flex flex-wrap items-center gap-x-5 bg-taxi py-2 text-coal print:hidden">
          <Link href="/" className={`${link} mr-auto text-[23px] font-extrabold max-md:basis-full`}>{site.name}</Link>
          <nav aria-label="Main" className="flex flex-wrap gap-x-5">
            {groups.map((g) => <Link key={g.id} href={`/#${g.id}`} className={link}>{g.nav}</Link>)}
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="band on-dark flex flex-wrap items-center gap-x-6 bg-coal py-7 text-[#f6f2e4] print:hidden">
          {[['/', 'All tools'], ['/about', 'About'], ['/contact', 'Contact'], ['/privacy', 'Privacy'], ['/terms', 'Terms']].map(([href, name]) => (
            <Link key={href} href={href} className={`${link} underline`}>{name}</Link>
          ))}
          <p className="basis-full text-sm">Results are estimates for planning, not tax, legal or financial advice.</p>
        </footer>
      </body>
    </html>
  );
}
