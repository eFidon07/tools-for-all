import Link from 'next/link';
import { TextPage } from '@/components/TextPage';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata = pageMetadata({ title: 'Privacy policy', description: `How ${site.name} handles your information.`, path: '/privacy' });

export default function Privacy() {
  return (
    <TextPage title="Privacy policy">
      <h2>What you type</h2>
      <p>The tools run in your browser. Salaries, invoices, CVs and other details are not sent to us. They are saved on your own device so they are there when you return. You can back them up or delete them on the <Link href="/your-data">saved work page</Link>.</p>
      <p>Your device’s time zone is used to guess your currency. The guess is made on your device and is not sent to us.</p>
      <h2>Links you share</h2>
      <p>When you share a calculation, the link itself holds the figures you typed. Anyone with the link can read them. That part of a link is not sent to our server when someone opens it. If you share through WhatsApp or another app, that app handles the message under its own policy.</p>
      <h2>Offline copy</h2>
      <p>Your browser keeps a copy of this site so the tools work without a connection. Clearing your browser data removes it.</p>
      <h2>Advertising</h2>
      {site.adsenseClient ? (
        <p>This site shows ads from Google. Google and other third-party vendors use cookies to serve ads based on your visits to this and other websites. You can turn off personalised ads in <a href="https://adssettings.google.com">Google Ads Settings</a>, and read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p>
      ) : (
        <p>This site does not show ads at the moment. If that changes, this page will explain how they use cookies and how to turn personalised ads off.</p>
      )}
      <h2>Other services</h2>
      <p>Our hosting provider may keep standard server logs, which include IP addresses, for security. We do not use analytics.</p>
      <h2>Your choices</h2>
      <p>You can block or delete cookies and site data in your browser settings and the tools will still work. For any question about your data, use the <Link href="/contact">contact page</Link>.</p>
    </TextPage>
  );
}
