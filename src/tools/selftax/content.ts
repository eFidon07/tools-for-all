import { percent, whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));
const $ = (v: number) => whole('USD', v);

export const content: Content = {
  id: 'selftax', slug: 'freelance-tax-calculator', group: 'work',
  name: 'Freelance tax calculator',
  short: 'Know how much of every payment to put away for tax.',
  title: 'Freelance Tax Calculator: How Much to Set Aside',
  description: 'Work out the tax on freelance or small business profit with the bands for your country, and what share of every payment to set aside.',
  words: 'self employed sole trader business income tax contractor',
  how: [
    'Nobody takes tax off your payments when you work for yourself, so the bill arrives later. Putting away a fixed share of every payment means the money is there when it does.',
    'The calculator takes your costs from your income to find your profit, applies your tax bands and social security to it, then turns the total into a share of the money clients pay you.',
  ],
  example: `With $40,000 of income, $6,000 of costs, 9% social security and the sample bands, profit is ${$(r.profit)}. Tax and social security come to ${$(r.owed)}, so you would put away ${percent(r.share)} of every payment.`,
  faq: [
    ['What counts as a business cost?', 'It depends on the country. Software, equipment, professional fees and work travel are commonly allowed. Keep every receipt, and check the list from your tax office.'],
    ['Do I pay sales tax or VAT as well?', 'You may have to register once your sales pass a limit. That tax is charged on top of your prices and passed on, so it is not included here.'],
    ['Is this the exact amount I will owe?', 'No. It is an estimate for saving. Some countries charge social security on only part of the profit or let you deduct some of it. Use a tax professional for your return.'],
  ],
};
