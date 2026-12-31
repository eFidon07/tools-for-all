import { GuideLinks } from '@/components/GuideLinks';
import { h1, lead, PageHeader } from '@/components/PageHeader';
import { guides } from '@/guides';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ title: 'Guides to money, work and study', description: 'Plain guides to pricing your work, tax bands, loans, invoices, contracts, job offers, grades and CVs, with worked figures.', path: '/guides' });

export default function Guides() {
  return (
    <>
      <PageHeader>
        <h1 className={h1}>Guides</h1>
        <p className={lead}>Plain answers to common questions about money, work and study, with the sums shown.</p>
      </PageHeader>
      <section aria-label="All guides" className="band pt-6 pb-20"><GuideLinks guides={guides} /></section>
    </>
  );
}
