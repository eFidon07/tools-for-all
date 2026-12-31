import { loan } from '@/lib/calc';
import { naira } from '@/lib/format';
import { evaluate, sampleState } from '@/lib/tool';
import type { Content } from '../types';
import { loanInput, tool, yearly } from './tool';

const input = loanInput(evaluate(tool, sampleState(tool)).parsed);
const l = loan(input);
const flat = loan({ ...input, method: 'flat' });

export const content: Content = {
  id: 'loan', slug: 'loan-calculator', group: 'money',
  name: 'Loan repayment calculator',
  short: 'Compare flat and reducing-balance interest before you borrow.',
  title: 'Loan Calculator Nigeria: Flat vs Reducing Balance',
  description: 'Work out monthly loan repayments in naira, compare flat and reducing-balance interest, and see the true yearly cost with fees.',
  how: [
    'With a reducing balance, interest is charged only on what you still owe, so the interest part of each payment shrinks. With a flat rate, interest is charged on the full original loan every month, even when most of it is paid back.',
    'Many quick-loan offers quote a monthly rate because it sounds small. The true yearly cost counts the interest, the upfront fees and compounding in one figure, so you can compare any two loans fairly.',
  ],
  example: `₦1 million over 12 months at 4% a month costs ${naira(l.pay)} a month on a reducing balance, or ${naira(l.interest)} in interest. The same 4% as a flat rate costs ${naira(flat.pay)} a month and ${naira(flat.interest)} in interest. With a 1% fee, the true yearly cost is ${yearly(l.yearlyCost)} for the first and ${yearly(flat.yearlyCost)} for the second.`,
  faq: [
    ['Which interest type do lenders use?', 'It varies, and adverts often leave it out. Ask for a repayment schedule. If the interest amount is the same every month, it is a flat rate.'],
    ['Are upfront fees part of the cost?', 'Yes. A 1% management fee on ₦1 million means ₦10,000 goes before you spend anything. The true yearly cost includes it, assuming the fee is taken out of the loan when it is paid to you.'],
    ['Does paying early save money?', 'On a reducing balance it usually does, unless there is a penalty. On a flat rate, the lender may still ask for all the interest, so check first.'],
  ],
};
