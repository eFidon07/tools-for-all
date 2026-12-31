import { bandTax, type Band } from '@/lib/calc';
import { percent, whole } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const bands: Band[] = [{ upTo: 10_000, rate: 0 }, { upTo: 45_000, rate: 20 }, { upTo: 0, rate: 40 }];
const tax = (v: number) => bandTax(v, bands).tax;
const $ = (v: number) => whole('USD', v);

export const guide: Guide = {
  slug: 'how-income-tax-bands-work',
  title: 'How income tax bands work, and why a raise is worth having',
  short: 'What a higher band really does to your pay.',
  description: 'A clear explanation of income tax bands, marginal and average rates, with worked figures. See why moving into a higher band does not cut your pay.',
  published: '2026-12-31',
  tools: ['takehome'],
  Body: () => (
    <>
      <p>“I turned down the overtime because it would have put me in a higher tax band.” People say this all over the world, and in nearly every case it cost them money. Tax bands do not work the way the phrase suggests.</p>
      <h2>Think of buckets</h2>
      <p>Imagine your income filling a row of buckets. The first is taxed at the lowest rate, and when it is full the rest spills into the next. A higher rate applies only to the money in that bucket. The money in the earlier ones does not change.</p>
      <p>This guide uses invented bands to keep the sums easy: no tax on the first {$(10_000)}, 20% from there to {$(45_000)}, and 40% on anything above.</p>
      <Figures head={['Taxable income', 'At 20%', 'At 40%', 'Total tax', 'Average rate']} rows={[30_000, 45_000, 46_000, 60_000].map((v) => { const p = bandTax(v, bands).parts; return [$(v), $(p[1].tax), $(p[2].tax), $(tax(v)), percent((tax(v) / v) * 100)]; })} />
      <h2>What the raise does</h2>
      <p>Look at the second and third rows. Someone on {$(45_000)} gets a raise of {$(1000)} and crosses into the 40% band. Their tax goes up by {$(tax(46_000) - tax(45_000))}, and they keep the other {$(1000 - (tax(46_000) - tax(45_000)))}. They keep a smaller part of the new money, but the old money is taxed exactly as before. They are better off.</p>
      <h2>Two rates, two uses</h2>
      <ul>
        <li>The <b>marginal rate</b> is the tax on your next bit of income. For the person on {$(46_000)}, it is 40%.</li>
        <li>The <b>average rate</b> is all your tax divided by all your income. For the same person, it is {percent((tax(46_000) / 46_000) * 100)}.</li>
      </ul>
      <p>Use the marginal rate for decisions about extra: overtime, a side job, a bigger pension payment. Use the average rate to know what share of your pay goes in tax overall. When someone says they “pay 40% tax”, they nearly always mean the marginal rate, and their real share is far lower.</p>
      <h2>Taxable income is not your salary</h2>
      <p>The bands apply to what is left after certain amounts come off. Depending on the country, those can include a personal allowance, pension payments, some insurance and gifts to charity. So the first step is to find your taxable income, and only then to use the bands.</p>
      <p>This also shows what a deduction is worth. If your marginal rate is 40% and you put {$(1000)} into a pension that comes off before tax, your take-home pay falls by {$(600)}, not {$(1000)}. A tax credit is different. It comes off the tax itself, so a credit of {$(1000)} is worth the full {$(1000)} to anyone who owes at least that much.</p>
      <h2>When more pay can leave you worse off</h2>
      <p>The rule that a raise always helps has real exceptions. They come from things other than the bands:</p>
      <ul>
        <li><b>Benefits that stop</b> at a certain income, such as help with rent or childcare.</li>
        <li><b>Allowances that shrink</b> as you earn more, which makes the true rate on that slice higher than the band shows.</li>
        <li><b>All-or-nothing rules</b>, where going one unit over a limit brings a charge on the whole amount.</li>
      </ul>
      <p>If you are near one of these, it is worth checking the exact limit. Sometimes a pension payment brings your income back under it.</p>
      <h2>Why a bonus looks heavily taxed</h2>
      <p>A bonus sits on top of your normal pay, so it is taxed at your marginal rate. Some payroll systems also treat a large month as if you earned that much every month, and take too much. This is normally corrected later in the year or when you file a return. In many countries, a bonus is taxed like any other pay by the end of the year.</p>
      <h2>Work out your own</h2>
      <ol>
        <li>Find this year’s bands on the website of your tax office. Make sure they are for your region if rates differ inside your country.</li>
        <li>Check whether they are listed for a year or a month.</li>
        <li>Enter them in the <Tool id="takehome">take-home pay calculator</Tool> with your pension and social security.</li>
        <li>Change the salary to the figure after the raise and compare the two results.</li>
      </ol>
      <p>You can also run it the other way: enter the pay you want to take home and see what salary to ask for. That is a much stronger place to start a pay discussion than a round number.</p>
      <p>Your payslip may still differ by a little. Payroll works month by month, and it can include student loans, local taxes or corrections from earlier months.</p>
    </>
  ),
};
