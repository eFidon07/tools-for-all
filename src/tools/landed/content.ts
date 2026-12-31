import { money, whole } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));

export const content: Content = {
  id: 'landed', slug: 'landed-cost-calculator', group: 'work',
  name: 'Import cost calculator',
  short: 'Find the true cost of goods once duty and tax are paid.',
  title: 'Landed Cost Calculator: Import Duty, Tax and Shipping',
  description: 'Work out the full landed cost of imported goods with shipping, duty, VAT or GST and clearance fees, in total and for each item.',
  words: 'customs duty shipping freight cif landed cost import',
  how: [
    'Most customs offices add the price of the goods, shipping and insurance, then charge duty on the total. Import tax is charged on that value plus the duty. Clearance and delivery go on at the end.',
    'Dividing by the number of items gives the real cost of each one, which is the figure to use when you set your selling price.',
  ],
  example: `Goods worth $2,000 with $300 shipping and $30 insurance, at 10% duty and 20% tax with $150 of fees, land at ${whole('USD', r.total)}. For 100 items, that is ${money('USD', r.each)} each.`,
  faq: [
    ['How do I find the duty rate?', 'Look up the HS code of your goods in the customs tariff of the country you are importing to. Your supplier normally knows the first six digits.'],
    ['Does every country charge duty this way?', 'No. Some, including the United States, charge duty on the price of the goods without shipping. In that case, put shipping under clearance and delivery.'],
    ['Do small parcels pay duty?', 'Many countries let low-value parcels in free of duty, but the limits differ and have been changing. Check with your customs office.'],
  ],
};
