import { selfEmployed } from '@/lib/calc';
import { percent, whole } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const bands = [{ upTo: 10_000, rate: 0 }, { upTo: 45_000, rate: 20 }, { upTo: 0, rate: 40 }];
const at = (income: number) => ({ income, costs: income * 0.15, ...selfEmployed({ income, costs: income * 0.15, allowance: 0, social: 9, paid: 0, bands }) });
const $ = (v: number) => whole('USD', v);
const mid = at(40_000);

export const guide: Guide = {
  slug: 'how-much-to-save-for-tax',
  title: 'How much should a freelancer save for tax?',
  short: 'Pick a share, move it on payday, and never fear the bill.',
  description: 'How to work out what share of each payment to put away for tax when you work for yourself, with examples and a simple routine that works in any country.',
  published: '2026-12-31',
  tools: ['selftax', 'takehome'],
  Body: () => (
    <>
      <p>When you have a job, tax leaves your pay before you see it. When you work for yourself, the full amount lands in your account and looks like yours. Some of it is not. The simplest way to avoid a nasty bill is to put a fixed share of every payment aside on the day it arrives.</p>
      <h2>What you are taxed on</h2>
      <p>In most countries you pay income tax on profit: the money clients paid you, less the costs of earning it. You may also owe a social security or national insurance contribution, which often covers a state pension or health care. As an employee, your employer may have paid part of that. Now it can all fall to you.</p>
      <p>If you charge VAT, GST or sales tax, that is separate again. You collect it for the tax office, so all of it should go straight into the tax pot.</p>
      <h2>Work out your share</h2>
      <p>Here is an example with made-up rates: nothing on the first {$(10_000)} of profit, 20% up to {$(45_000)}, 40% above that, and 9% social security on all profit. Costs are 15% of income.</p>
      <Figures head={['Income', 'Profit', 'Tax and social security', 'Share to set aside']} rows={[20_000, 40_000, 80_000].map((x) => { const y = at(x); return [$(x), $(y.profit), $(y.owed), percent(y.share)]; })} />
      <p>Two things stand out. The share of income is lower than the headline rates, because costs and the tax-free band come off first. And it goes up as you earn more, so a share that worked last year can be too small this year.</p>
      <p>To find yours, put the bands from your tax office into the <Tool id="selftax">freelance tax calculator</Tool>. It gives you one percentage to use on every payment.</p>
      <h2>If you do not know yet</h2>
      <p>In your first year you may have no idea what you will earn. Make a cautious guess at the year, run the figures, and round the share up. Look at it again every three months. Having too much in the pot is a pleasant problem. Having too little means borrowing to pay tax.</p>
      <h2>Make it automatic</h2>
      <ol>
        <li>Open a second account and use it only for tax. A savings account that pays interest is ideal, as long as you can take money out without a penalty.</li>
        <li>Each time a client pays, move the share across the same day. On a {$(1000)} payment at {percent(mid.share, 0)}, that is {$(10 * Math.round(mid.share))}.</li>
        <li>Treat what is left as your income. Pay your costs and yourself from it.</li>
        <li>Touch the tax account only to pay tax.</li>
      </ol>
      <p>Doing it on each payment matters more than getting the share perfect. A monthly transfer is easy to skip in a slow month, and that is when the money is most tempting.</p>
      <h2>Claim every cost you are allowed</h2>
      <p>Each cost you can claim lowers your profit, and so your tax. Common ones are software, equipment, professional fees, insurance, training that keeps your skills current and travel to see clients. If you work at home, you may be able to claim part of the rent, power and internet.</p>
      <p>The rules on what counts, and on how equipment is treated, vary a lot. Read the list from your tax office. Do not buy something just because you can claim it, though. At a 29% rate, spending {$(100)} saves {$(29)} in tax and still costs you {$(71)}.</p>
      <h2>Keep records as you go</h2>
      <p>Take a photo of each receipt when you get it, and save every invoice you send. Use a separate bank account for business, even if the law does not ask for one. When tax time comes, the work is mostly done, and you can answer questions years later.</p>
      <h2>Know your dates</h2>
      <p>Find out four things and put them in your calendar:</p>
      <ul>
        <li>when you must register as self-employed</li>
        <li>when the tax return is due</li>
        <li>when the payment is due, which may be a different day</li>
        <li>whether you must pay in advance during the year, as many countries ask</li>
      </ul>
      <p>Payments in advance surprise a lot of people in their second year, because they can fall at the same time as the first full bill. If you have been putting money away all along, the money will be there.</p>
      <h2>If you are already behind</h2>
      <p>File the return on time even if you cannot pay. Penalties for not filing are often separate from interest on what you owe. Then contact the tax office before the deadline and ask about paying in instalments. Many will agree to a plan if you ask early.</p>
      <p>If you also have a job, the <Tool id="takehome">take-home pay calculator</Tool> shows what is already being taken from your salary, so you can see which band your freelance profit lands in.</p>
      <p>Clients abroad, a mix of salary and freelance work, or a sudden good year are all reasons to pay an accountant for an hour. The fee is often a cost you can claim.</p>
    </>
  ),
};
