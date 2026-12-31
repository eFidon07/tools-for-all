import { whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));
const $ = (v: number) => whole('USD', v);

export const content: Content = {
  id: 'power', slug: 'solar-savings-calculator', group: 'money',
  name: 'Solar savings calculator',
  short: 'See if solar beats your electricity bill, and when it pays off.',
  title: 'Solar Savings Calculator: Solar vs Grid Cost and Payback',
  description: 'Compare the monthly cost of solar and grid electricity, with equipment included, and see when solar pays for itself. You can add a generator too.',
  words: 'electricity energy fuel generator battery panels bill payback',
  how: [
    'Grid power is a price for each unit. Solar costs almost nothing to run but a lot to buy. To compare them, the calculator spreads the price of equipment over the years it should last.',
    'It then works out how many months of savings it takes for solar to pay back what you spent on it. Tick the box if you also want to compare a generator, for a home off the grid or with frequent power cuts.',
  ],
  example: `Using 10 kWh a day, the sample prices give about ${$(r.grid)} a month for the grid and ${$(r.solar)} for solar.`,
  faq: [
    ['How do I find my daily use?', 'Your electricity bill shows units, or kWh, for the month. Divide by the number of days. You can also read your meter at the same time on two days.'],
    ['Are batteries included?', 'Include them in the cost of the solar system. They often wear out before the panels, so use a shorter life or add the price of a second set.'],
    ['Can I sell power back?', 'Some countries pay for solar power sent to the grid. Take that income off the yearly upkeep to include it.'],
  ],
};
