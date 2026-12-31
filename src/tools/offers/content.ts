import { money } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const { a, b } = result(samplePage(tool));

export const content: Content = {
  id: 'offers', slug: 'job-offer-calculator', group: 'study',
  name: 'Job offer comparison',
  short: 'Compare two offers on pay, hours, travel and benefits.',
  title: 'Job Offer Comparison Calculator: Which Pays More?',
  description: 'Compare two job offers on salary, bonus, benefits, travel, hours and time off, and see which pays more for each hour of your time.',
  words: 'salary compare career commute benefits',
  how: [
    'A bigger salary can be worth less once you count a long commute, extra hours and fewer days off. This tool turns each offer into one figure: what you earn for each hour the job takes, travel included.',
    'Benefits are added after tax at the value you give them. Use what it would cost you to buy the same thing yourself.',
  ],
  example: `In the sample, offer B pays $6,000 more. After travel, hours and benefits, offer A is worth ${money('USD', a.hourly)} an hour and offer B ${money('USD', b.hourly)}.`,
  faq: [
    ['How do I value health cover or a pension?', 'For health cover, use the price of a similar plan. For a pension, use the amount the employer pays in each year, not your own share.'],
    ['Can I use this to negotiate?', 'Yes. Raise the salary of the weaker offer until the two match. The difference is a reasoned figure to ask for.'],
  ],
};
