import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import { CurrencyPicker } from '@/components/CurrencyPicker';
import { Offline } from '@/components/Offline';
import { site } from '@/lib/site';
import { groups } from '@/tools';
import './globals.css';

export const metadata: Metadata = {
  icons: { apple: '/icons/180.png' },
  metadataBase: site.url ? new URL(site.url) : undefined,
  other: site.adsenseClient ? { 'google-adsense-account': site.adsenseClient } : undefined,
};
export const viewport: Viewport = { themeColor: '#0b6b4f' };

const link = 'inline-flex min-h-11 items-center transition-colors hover:text-accent';

/** An equals sign, which is also two lines on a page. Matches icon.svg. */
const Mark = () => (
  <svg aria-hidden viewBox="0 0 32 32" className="size-7"><rect width="32" height="32" rx="9" className="fill-solid" /><path d="M8 13h16M8 19h16" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {site.adsenseClient ? <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`} crossOrigin="anonymous" /> : null}
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-page focus:p-3">Skip to the page</a>
        <header className="band flex flex-wrap items-center gap-x-6 border-b border-line py-2.5 print:hidden">
          <Link href="/" className={`${link} mr-auto gap-2.5 text-lg font-bold tracking-[-.02em]`}><Mark />{site.name}</Link>
          <div className="md:order-last"><CurrencyPicker /></div>
          <nav aria-label="Main" className="flex flex-wrap gap-x-5 max-md:basis-full text-[15px] font-medium text-soft">
            {groups.map((g) => <Link key={g.id} href={`/#${g.id}`} className={link}>{g.nav}</Link>)}
            <Link href="/guides" className={link}>Guides</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="band flex flex-wrap items-center gap-x-6 border-t border-line py-8 text-sm text-soft print:hidden">
          {[['/', 'All tools'], ['/guides', 'Guides'], ['/about', 'About'], ['/your-data', 'Your saved work'], ['/contact', 'Contact'], ['/privacy', 'Privacy'], ['/terms', 'Terms']].map(([href, name]) => (
            <Link key={href} href={href} className={link}>{name}</Link>
          ))}
          <p className="mt-2 basis-full">Results are estimates for planning, not tax, legal or financial advice.</p>
        </footer>
        <Offline />
      </body>
    </html>
  );
}
