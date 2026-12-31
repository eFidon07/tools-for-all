import { TextPage } from '@/components/TextPage';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata = pageMetadata({ title: 'About us', description: `What ${site.name} is and how its results are worked out.`, path: '/about' });

export default function About() {
  return (
    <TextPage title="About us">
      <p>{site.name} is a set of free tools for everyday money, freelance work, study and job hunting. They work in any country and in the currency you choose.</p>
      <h2>How we work out results</h2>
      <p>Each tool page explains its method and most show an example, so you can check the sums yourself. The take-home pay and freelance tax tools use the tax bands you type in, so they fit any country. The same goes for import duty, sales tax and grading scales: you enter or choose the ones that apply to you.</p>
      <h2>Currencies</h2>
      <p>Choose your currency at the top of any page. Changing it changes the sign and the sample figures. It does not convert amounts you typed, because exchange rates move all day.</p>
      <h2>What to keep in mind</h2>
      <p>Results are estimates. For a decision that matters, confirm with your employer, a tax professional, a lawyer or the office concerned. If you find a mistake, please tell us and we will correct it.</p>
    </TextPage>
  );
}
