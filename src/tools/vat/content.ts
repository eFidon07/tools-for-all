import type { Content } from '../types';

export const content: Content = {
  id: 'vat', slug: 'vat-calculator', group: 'money',
  name: 'VAT and sales tax calculator',
  short: 'Add tax to a price, or take it back out.',
  title: 'VAT, GST and Sales Tax Calculator: Add or Remove Tax',
  description: 'Add VAT, GST or sales tax to a price, or work out the price before tax from a total. Works with any rate and any currency.',
  words: 'gst sales tax remove reverse',
  how: [
    'To add tax, multiply the price by the rate. To take it out of a total, divide by one plus the rate. Taking the percentage straight off the total is a common mistake and gives the wrong answer.',
  ],
  example: 'At 20%, a price of $100 becomes $120 with tax. Going back, $120 divided by 1.2 is $100. Taking 20% off $120 would give $96, which is wrong.',
  faq: [
    ['What rate should I use?', 'Use the rate your tax office lists for what you sell. Many countries have lower rates for food, books or medicine, and some places add a local rate on top.'],
    ['Are VAT and sales tax the same?', 'The sum is the same. VAT and GST are charged at each step of a sale and businesses claim back what they paid. Sales tax is normally charged once, to the final buyer.'],
    ['Why is my receipt out by a cent?', 'Shops round each item, and small differences add up. Tax offices accept either method in most places.'],
  ],
};
