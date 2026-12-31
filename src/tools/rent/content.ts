import { whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));
const $ = (v: number) => whole('USD', v);

export const content: Content = {
  id: 'rent', slug: 'rent-calculator', group: 'money',
  name: 'Moving cost calculator',
  short: 'Add the deposit, fees and first rent before you sign.',
  title: 'Rent and Moving Cost Calculator: Deposit, Fees and First Rent',
  description: 'Add up the deposit, upfront rent, agency and legal fees and moving costs for a new home, and see how much to save each month.',
  words: 'house apartment flat landlord agency bond security deposit tenant weekly',
  how: [
    'The advertised rent is rarely what you pay to get the keys. You may owe a deposit, also called a bond, plus rent in advance and fees to an agent or lawyer.',
    'The calculator adds every charge, takes away what you have saved, and divides the rest by the months you have left. It works whether rent is quoted by the week, month or year.',
  ],
  example: `A home at $1,200 a month with one month upfront, a $1,200 deposit and $400 of moving costs takes ${$(r.total)} to move into. With $800 saved and four months to go, you need ${$(r.monthly)} a month.`,
  faq: [
    ['Are agency fees normal?', 'It depends on where you live. In some places the tenant pays, in others the landlord does, and some countries have banned or capped them. Ask for every charge in writing before you pay anything.'],
    ['Do I get the deposit back?', 'Usually, less the cost of any damage. Take dated photos on the day you move in and make sure the agreement says when it is returned.'],
    ['How much rent can I afford?', 'A common guide is about 30% of take-home pay. Travel matters too: a cheaper home far from work can cost more overall.'],
  ],
};
