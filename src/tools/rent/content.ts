import { rent } from '@/lib/calc';
import { naira } from '@/lib/format';
import { evaluate, sampleState } from '@/lib/tool';
import type { Content } from '../types';
import { rentInput, tool } from './tool';

const r = rent(rentInput(evaluate(tool, sampleState(tool)).parsed));

export const content: Content = {
  id: 'rent', slug: 'rent-calculator', group: 'money',
  name: 'Move-in rent calculator',
  short: 'Add agency, legal, caution and service charges to the rent.',
  title: 'Rent Calculator Nigeria: Agency, Legal and Caution Fees',
  description: 'Add agency, legal, caution and service charges to your rent, see the full cost of moving in, and how much to save each month.',
  how: [
    'The advertised rent is rarely what you pay to get the keys. Most landlords ask for a full year, and the agent and lawyer usually charge a percentage of that rent on top.',
    'This calculator adds each charge, takes away what you have saved, and divides the rest by the months you have left. It also shows the renewal cost, since agency, legal and caution are normally paid once.',
  ],
  example: `A flat at ₦1.5 million with 10% agency, 10% legal, ₦200,000 caution and ₦150,000 service charge costs ${naira(r.total)} to move into. With ₦300,000 saved and eight months to go, you need ${naira(r.monthly)} a month. The second year costs ${naira(r.renewal)}.`,
  faq: [
    ['Are agency and legal fees fixed at 10%?', 'No. 10% each is common, but agents quote different figures and many will negotiate. Ask for every charge in writing before you pay for an inspection.'],
    ['Do I get the caution deposit back?', 'It should be refunded when you leave, less the cost of any damage. Take dated photos on the day you move in and have the refund terms written into the agreement.'],
    ['How much rent can I afford?', 'A common guide is to keep rent within about 30% of take-home pay. Commuting cost matters too: a cheaper flat far from work can cost more overall.'],
  ],
};
