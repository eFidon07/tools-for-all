import { whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool))!;
const $ = (v: number) => whole('USD', v);

export const content: Content = {
  id: 'takehome', slug: 'take-home-pay-calculator', group: 'money',
  name: 'Take-home pay calculator',
  short: 'See what is left after tax, or what salary to ask for.',
  title: 'Take-Home Pay Calculator for Any Country: Gross to Net',
  description: 'Work out take-home pay after tax, pension and social security using your own tax bands, or find the salary to ask for. Any country, any currency.',
  words: 'salary net gross paye income tax wage raise',
  how: [
    'Every country taxes pay in much the same way: income is split into bands, and each band has its own rate. This calculator lets you type the bands for your country, so it does not go out of date when a rate changes.',
    'Pension comes off first, unless you say it is paid after tax. Any tax-free allowance comes off next, and the bands are applied to what is left. Social security is worked out on the full salary, up to a limit if your country has one.',
    'Choose “What salary to ask for” to work backwards. Type the pay you want in your account and the calculator finds the salary that leaves it.',
  ],
  example: `With the sample bands, a salary of $50,000 with 5% pension and 6% social security has taxable income of ${$(r.taxable)}. Tax is ${$(r.tax)} for the year, which leaves ${$(r.net / 12)} a month.`,
  faq: [
    ['Where do I find my tax bands?', 'On the website of your national tax office. Search for “income tax rates” with the name of your country and the tax year. Bands are usually listed for a full year.'],
    ['Does a raise into a higher band cut my pay?', 'Not by itself. Only the money inside the higher band is taxed at the higher rate. Pay can dip where a benefit or exemption ends at a certain salary, so check for those.'],
    ['Why is my payslip different?', 'Payslips can include student loans, local taxes, union fees, benefits and tax owed from earlier months. Some countries also reduce allowances for high earners, which this tool does not do for you.'],
  ],
};
