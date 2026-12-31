import { TextPage } from '@/components/TextPage';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata = pageMetadata({ title: 'About us', description: `What ${site.name} is and how its results are worked out.`, path: '/about' });

export default function About() {
  return (
    <TextPage title="About us">
      <p>{site.name} is a small set of free tools for everyday money, freelance work, school and job hunting, made with Nigeria in mind.</p>
      <h2>How we work out results</h2>
      <p>Each tool page explains its method and most show an example, so you can check the sums yourself. Tax figures follow the Nigeria Tax Act 2025. Where a result depends on official rates, the page shows when we last checked them and where. Where rates vary, such as import levies or admission formulas, you can edit them.</p>
      <h2>What to keep in mind</h2>
      <p>Results are estimates. For a decision that matters, confirm with your employer, a tax professional, a lawyer or the office concerned. If you find a mistake, please tell us and we will correct it.</p>
    </TextPage>
  );
}
