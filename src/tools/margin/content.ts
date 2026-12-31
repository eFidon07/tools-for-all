import { count, money, percent } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));

export const content: Content = {
  id: 'margin', slug: 'profit-margin-calculator', group: 'work',
  name: 'Price and profit calculator',
  short: 'Set a price that leaves a profit, and find your break-even.',
  title: 'Profit Margin Calculator: Price, Markup and Break-Even',
  description: 'Find the price to charge for the margin you want, see markup and profit per item, and how many you must sell to break even.',
  words: 'markup selling price break even shop business profit',
  how: [
    'Margin is profit as a share of the selling price. Markup is the same profit as a share of the cost. They are easy to mix up, and using one for the other leaves you short.',
    'Break-even is the number of items you must sell in a month before the profit on them covers your fixed costs.',
  ],
  example: `An item that costs $12 needs a price of ${money('USD', r.price)} for a 40% margin. That is a markup of ${percent(r.markup)}. With $1,500 of fixed costs, you break even at ${count(r.breakEven!)} items a month.`,
  faq: [
    ['What is a good margin?', 'It varies widely. Grocery shops often live on a few percent, while software can keep most of the price. Compare with businesses like yours.'],
    ['What belongs in the cost?', 'Everything that goes up when you sell one more: materials, packaging, delivery you pay for and card fees. Rent and wages are fixed costs.'],
  ],
};
