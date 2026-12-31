import { loan } from '@/lib/calc';
import { whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { loanInput, tool, yearly } from './tool';

const input = loanInput(samplePage(tool));
const $ = (v: number) => whole('USD', v);
const l = loan(input);
const flat = loan({ ...input, method: 'flat' });

export const content: Content = {
  id: 'loan', slug: 'loan-calculator', group: 'money', words: 'borrow interest apr repayment mortgage car credit',
  name: 'Loan repayment calculator',
  short: 'See the monthly payment and the true cost before you borrow.',
  title: 'Loan Calculator: Monthly Payment, Interest and True Cost',
  description: 'Work out monthly loan repayments in any currency, compare flat and reducing-balance interest, and see the true yearly cost with fees.',
  how: [
    'Most bank loans, car loans and mortgages use a reducing balance, also called an amortising loan. Interest is charged only on what you still owe, so the interest part of each payment shrinks. With a flat rate, interest is charged on the full original loan every month, even when most of it is paid back.',
    'Some lenders quote a monthly rate because it sounds small. The true yearly cost counts the interest, the upfront fees and compounding in one figure, so you can compare any two loans fairly.',
  ],
  example: `$10,000 over 12 months at 12% a year costs ${$(l.pay)} a month on a reducing balance, or ${$(l.interest)} in interest. The same 12% as a flat rate costs ${$(flat.pay)} a month and ${$(flat.interest)} in interest. With a 1% fee, the true yearly cost is ${yearly(l.yearlyCost)} for the first and ${yearly(flat.yearlyCost)} for the second.`,
  faq: [
    ['Which interest type do lenders use?', 'It varies, and adverts often leave it out. Ask for a repayment schedule. If the interest amount is the same every month, it is a flat rate.'],
    ['Are upfront fees part of the cost?', 'Yes. A 1% fee on 10,000 means 100 goes before you spend anything. The true yearly cost includes it, assuming the fee is taken out of the loan when it is paid to you.'],
    ['Does paying early save money?', 'On a reducing balance it usually does, unless there is a penalty. On a flat rate, the lender may still ask for all the interest, so check first.'],
  ],
};
