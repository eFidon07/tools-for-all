import Link from 'next/link';
import { TextPage } from '@/components/TextPage';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata = pageMetadata({ title: 'Terms of use', description: `The terms for using ${site.name}.`, path: '/terms' });

export default function Terms() {
  return (
    <TextPage title="Terms of use">
      <p>By using {site.name} you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Estimates, not advice</h2>
      <p>The tools give estimates for planning. They are not tax, legal, or financial advice. Laws, rates and grading rules differ between countries and change, and your own case may differ. Check important figures with the office concerned or a qualified professional before you act on them.</p>
      <h2>Documents you make</h2>
      <p>Invoices, receipts, payslips, contracts, letters and CVs you create here are yours. You are responsible for what you put in them and for checking that they suit your purpose. Rules for these documents differ by country. The contract is a general template, so ask a lawyer to review it for large or unusual jobs.</p>
      <h2>Fair use</h2>
      <p>The tools are free for personal and business use. Please do not try to disrupt the site, or use it to create false or misleading documents.</p>
      <h2>Our responsibility</h2>
      <p>We work to keep the site accurate and available but cannot promise it will always be either. As far as the law allows, we are not responsible for losses that come from relying on a result.</p>
      <h2>Changes and questions</h2>
      <p>We may update these terms as the site grows. Questions are welcome through the <Link href="/contact">contact page</Link>. See also our <Link href="/privacy">privacy policy</Link>.</p>
    </TextPage>
  );
}
