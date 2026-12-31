import { TextPage } from '@/components/TextPage';
import { YourData } from '@/components/YourData';
import { pageMetadata } from '@/lib/metadata';
import { contents } from '@/tools';

export const metadata = pageMetadata({ title: 'Your saved work', description: 'Back up, restore or delete the invoices, CVs and figures saved in your browser.', path: '/your-data' });

export default function Page() {
  return (
    <TextPage title="Your saved work">
      <p>Everything you type is kept in this browser and nowhere else. If you clear your browser or lose your phone, it is gone, so back up anything you would miss.</p>
      <YourData ids={contents.map((c) => c.id)} />
    </TextPage>
  );
}
