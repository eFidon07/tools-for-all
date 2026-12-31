import { rate } from '@/lib/calc';
import { money } from '@/lib/format';
import { evaluate, sampleState } from '@/lib/tool';
import type { Content } from '../types';
import { rateInput, tool } from './tool';

const h = rate(rateInput(evaluate(tool, sampleState(tool)).parsed));

export const content: Content = {
  id: 'rate', slug: 'freelance-rate-calculator', group: 'work',
  name: 'Freelance rate calculator',
  short: 'Turn the income you want into an hourly and daily rate.',
  title: 'Freelance Rate Calculator: Hourly and Daily Rate',
  description: 'Turn the yearly income you want into an hourly and daily freelance rate that covers tax, business costs and unpaid hours.',
  how: [
    'An employee is paid for every working hour. A freelancer is paid only for client hours, and also covers tax, equipment, power and time off.',
    'The calculator adds enough for tax to the pay you want, then adds your business costs. Costs go in after tax because tax is normally charged on profit. It divides the total by the hours clients will really pay for, once holidays, pitching and admin are taken out.',
  ],
  example: `To take home $30,000 with $3,000 of costs and 18% set aside for tax, you must bill about $${Math.round(h.need).toLocaleString('en-US')} a year. With ${Math.round(h.hours).toLocaleString('en-US')} billable hours, that is ${money('$', h.hourly)} an hour, more than double the $14.42 you get by dividing $30,000 by 2,080 hours.`,
  faq: [
    ['What share of my hours is billable?', 'Between 50% and 70% is a sensible planning range. New freelancers are often lower because finding clients takes time.'],
    ['Should I quote by the hour or by the project?', 'Use the hourly rate to check your maths, then quote a fixed price for clear work. That way finishing quickly does not cut your pay.'],
    ['Should I charge foreign clients in naira?', 'Pricing in the currency of the client protects you from exchange rate swings and is easier for them to approve.'],
  ],
};
