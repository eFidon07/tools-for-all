import { duty } from '@/lib/calc';
import { naira } from '@/lib/format';
import { CUSTOMS_INFO } from '@/lib/rates';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { dutyInput, tool } from './tool';

const d = duty(dutyInput(samplePage(tool)));

export const content: Content = {
  id: 'duty', slug: 'import-duty-calculator', group: 'nigeria', words: 'customs import levy clearing',
  name: 'Nigeria import duty calculator',
  short: 'Estimate the landed cost of goods coming into Nigeria.',
  title: 'Import Duty Calculator Nigeria: Customs Charges and Landed Cost',
  description: 'Estimate Nigeria Customs duty, surcharge, levies and VAT on imported goods, and see the full landed cost in naira.',
  how: [
    'Customs starts from the CIF value: the cost of the goods, plus insurance, plus freight, converted to naira at the Customs exchange rate rather than your bank rate.',
    'Import duty is a percentage of CIF, set by the HS code of the goods. A surcharge on that duty, an inspection or FOB levy, and the ECOWAS levy are added. VAT is then charged on the whole lot, including the duty.',
    'Every rate is editable because levies change and vary between goods. Treat the result as an estimate for planning, and confirm with a licensed customs agent.',
  ],
  example: `Goods worth $2,000 with $300 freight and $30 insurance, at a sample rate of ₦1,500 to the dollar and 20% duty, have a CIF value of ${naira(d.cif)}. Charges come to about ${naira(d.total)}, for a landed cost of ${naira(d.landed)}.`,
  faq: [
    ['How do I find the duty rate?', 'Look up the HS code of your goods in the Nigeria Customs Service tariff, or ask your supplier for the code and your agent for the rate.'],
    ['What is not included?', 'Terminal charges, shipping line fees, agent fees, storage and local delivery. For small shipments these can be larger than the duty.'],
    ['Can Customs reject my invoice value?', 'Yes. If the declared value looks too low, officers can assess a higher one, and the charges rise with it. Keep payment receipts.'],
  ],
  rates: CUSTOMS_INFO,
};
