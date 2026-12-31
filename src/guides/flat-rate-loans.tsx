import { loan } from '@/lib/calc';
import { percent, whole } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const base = { amount: 10_000, rate: 12, per: 'year', months: 12, method: 'reducing', fee: 0 };
const $ = (v: number) => whole('USD', v);
const reducing = loan(base);
const flat = loan({ ...base, method: 'flat' });
const flatFee = loan({ ...base, method: 'flat', fee: 3 });
const cost = (l: ReturnType<typeof loan>) => percent(l.yearlyCost!);

export const guide: Guide = {
  slug: 'flat-rate-vs-reducing-balance-loans',
  title: 'Flat rate or reducing balance: what a loan really costs',
  short: 'Why two loans at 12% can cost very different amounts.',
  description: 'Two loans can both say 12% and cost very different amounts. See how flat and reducing-balance interest work, with figures, and what to ask a lender.',
  published: '2026-12-31',
  tools: ['loan'],
  Body: () => (
    <>
      <p>Two lenders offer you {$(base.amount)} for a year. Both say the interest rate is 12%. One will cost you {$(reducing.interest)} in interest and the other {$(flat.interest)}. Neither is lying. They are working out interest in different ways, and the advert may not tell you which.</p>
      <h2>Reducing balance: interest on what you still owe</h2>
      <p>With a reducing balance, each month you pay interest only on the part of the loan you have not paid back. In the first month you owe the full {$(base.amount)}, so the interest is highest. As the debt shrinks, so does the interest, and more of each payment goes towards the loan itself.</p>
      <p>Most mortgages and bank loans work this way. You may also see it called an amortising loan.</p>
      <h2>Flat rate: interest on the full amount, all the way through</h2>
      <p>With a flat rate, the interest is worked out on the original loan for the whole term. In the last month you may owe less than a tenth of what you borrowed, but you still pay interest as if you owed all of it.</p>
      <p>On average, over the life of the loan, you owe only a little more than half of what you borrowed. That is why a flat rate costs nearly twice as much as the same number on a reducing balance.</p>
      <Figures head={[`${$(base.amount)} at 12% a year`, 'Reducing', 'Flat']} rows={[
        ['Monthly payment', $(reducing.pay), $(flat.pay)],
        ...[12, 24, 36].map((months) => [`Interest over ${months} months`, $(loan({ ...base, months }).interest), $(loan({ ...base, months, method: 'flat' }).interest)]),
        ['True yearly cost, 12 months', cost(reducing), cost(flat)],
      ]} />
      <p>The monthly payments look close, which is what makes this easy to miss. The difference only shows when you add up the whole term.</p>
      <h2>Fees make the gap wider</h2>
      <p>Many lenders take an upfront fee out of the money before you receive it. If you borrow {$(base.amount)} with a 3% fee, you get {$(base.amount - flatFee.fees)} but pay back, with interest, the full {$(base.amount)}. On the flat-rate loan above, that raises the true yearly cost from {cost(flat)} to {cost(flatFee)}.</p>
      <p>The true yearly cost puts interest, fees and the timing of each payment into one figure. Many countries make lenders show something like it, often called the APR or annual percentage rate. The rules for working it out are not the same everywhere, so use it to compare loans in the same country rather than across borders.</p>
      <h2>Watch for monthly rates</h2>
      <p>A rate of 3% sounds small until you notice it is per month. Twelve months of that is 36% before compounding. Short-term lenders often quote monthly or even daily rates, so always ask, “Is that per month or per year?”</p>
      <h2>Paying early</h2>
      <p>On a reducing balance, paying extra or finishing early normally saves interest, because you owe less for less time. On a flat rate, the lender may have fixed all the interest at the start and still ask for it. Some lenders also charge a penalty for closing a loan early. If you think you might pay it off soon, this matters as much as the rate.</p>
      <h2>Questions to ask before you sign</h2>
      <ol>
        <li>Is the interest flat or on a reducing balance?</li>
        <li>Is the rate per month or per year, and can it change?</li>
        <li>How much money will reach my account after fees?</li>
        <li>What is the total I will have paid by the end?</li>
        <li>What happens if I pay early, and what happens if I pay late?</li>
        <li>Can I have the full repayment schedule in writing?</li>
      </ol>
      <p>The schedule answers most of these on its own. If the interest column shows the same amount every month, it is a flat-rate loan. If it gets smaller each month, it is a reducing balance.</p>
      <h2>Compare the offers side by side</h2>
      <p>Put each offer into the <Tool id="loan">loan calculator</Tool> with its own rate, type and fees, then compare two lines: the true yearly cost and the full cost of borrowing. A longer loan can have a lower yearly cost and still take more money from you overall, because you pay it for longer.</p>
      <p>Then ask whether the monthly payment would still be comfortable in a bad month. The cheapest loan is a poor choice if one late payment brings a heavy penalty. And if you are borrowing to cover other debts, speak to a free debt advice service first, if there is one where you live.</p>
    </>
  ),
};
