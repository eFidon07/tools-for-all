import type { Content } from '../types';

export const content: Content = {
  id: 'split', slug: 'bill-split-calculator', group: 'money',
  name: 'Bill splitter',
  short: 'Share a bill with a tip, down to the last coin.',
  title: 'Bill Split Calculator: Share a Bill and Tip',
  description: 'Split a bill between any number of people with a tip, rounded so nobody ends up short. Works in any currency.',
  words: 'tip restaurant share friends divide',
  how: ['The tip is added to the bill and the total is shared equally. Each share is rounded up, so the money on the table always covers the bill.', 'Round to a whole amount when people are paying in cash. The small extra can go towards the tip.'],
  example: 'A bill of $84 with a 10% tip is $92.40. Between four people, that is $23.10 each.',
  faq: [
    ['How much should I tip?', 'It depends on the country. It is expected in some places, optional in others, and already on the bill in many. Look for a service charge before you add one.'],
    ['What if people ordered very different things?', 'Split the shared dishes here, then add what each person had on their own.'],
  ],
};
