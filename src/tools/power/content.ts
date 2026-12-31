import { whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));
const $ = (v: number) => whole('USD', v);

export const content: Content = {
  id: 'power', slug: 'power-cost-calculator', group: 'money',
  name: 'Solar, grid and generator costs',
  short: 'Compare what your electricity really costs a month.',
  title: 'Solar vs Grid vs Generator: Power Cost Calculator',
  description: 'Compare the monthly cost of grid power, solar and a generator, with equipment and fuel included, and see when solar pays for itself.',
  words: 'electricity energy fuel petrol diesel battery panels light bill',
  how: [
    'Grid power is a price for each unit. A generator adds fuel and servicing. Solar costs almost nothing to run but a lot to buy. To compare them, the calculator spreads the price of equipment over the years it should last.',
    'It then works out how many months of savings it takes for solar to pay back what you spent on it.',
  ],
  example: `Using 10 kWh a day, the sample prices give about ${$(r.grid)} a month for the grid, ${$(r.solar)} for solar and ${$(r.generator)} for a generator.`,
  faq: [
    ['How do I find my daily use?', 'Your electricity bill shows units, or kWh, for the month. Divide by the number of days. With a prepaid meter, note the balance at the same time on two days.'],
    ['Are batteries included?', 'Include them in the cost of the solar system. They often wear out before the panels, so use a shorter life or add the price of a second set.'],
    ['Can I sell power back?', 'Some countries pay for solar power sent to the grid. Take that income off the yearly upkeep to include it.'],
  ],
};
