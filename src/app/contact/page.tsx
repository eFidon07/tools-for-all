import { TextPage } from '@/components/TextPage';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata = pageMetadata({ title: 'Contact us', description: `How to reach ${site.name}.`, path: '/contact' });

export default function Contact() {
  return (
    <TextPage title="Contact us">
      <p>Found a wrong figure, or want a tool added? We want to hear about it.</p>
      {site.email ? <p>Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p> : <p>Our email address will be here soon.</p>}
    </TextPage>
  );
}
