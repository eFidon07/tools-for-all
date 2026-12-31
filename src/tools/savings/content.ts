import { duration, whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));
const $ = (v: number) => whole('USD', v);

export const content: Content = {
  id: 'savings', slug: 'savings-calculator', group: 'money',
  name: 'Savings goal calculator',
  short: 'See how savings grow and when you reach your goal.',
  title: 'Savings Calculator: Compound Interest and Goal Planner',
  description: 'See how regular savings grow with compound interest, how long a goal will take, and how much to put away each month to reach it on time.',
  words: 'compound interest invest deposit emergency fund',
  how: [
    'Interest is added each month, and the next month earns interest on that too. This is compound interest, and it matters more the longer you leave the money.',
    'Set a goal to see how long it will take at your current pace, and how much to add each month to get there in the years you chose.',
  ],
  example: `Starting with $1,000 and adding $200 a month at 5% a year, you would have ${$(r.balance)} after five years, of which ${$(r.interest)} is interest. A goal of $15,000 takes ${duration(r.toGoal!)}.`,
  faq: [
    ['What rate should I use?', 'For a savings account, use the yearly rate the bank quotes. For investments nobody can promise a rate, so try a low one and a high one.'],
    ['Does this include inflation?', 'No. To see the result in the value of money today, take your expected inflation rate away from the interest rate.'],
    ['Is interest taxed?', 'Often, yes. Some countries have tax-free savings accounts, so it is worth asking your bank.'],
  ],
};
