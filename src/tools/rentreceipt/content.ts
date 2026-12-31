import type { Content } from '../types';

export const content: Content = {
  id: 'rentreceipt', slug: 'rent-receipt-generator', group: 'money', document: true,
  name: 'Rent receipt maker',
  short: 'Proof of rent for tax, visas or your next landlord.',
  title: 'Free Rent Receipt Generator: Print or Save as PDF',
  description: 'Make a rent receipt with the address, dates and amount paid, in any currency. Useful for tax relief, visas and references.',
  words: 'landlord tenant proof of rent hra tax relief',
  how: [
    'A rent receipt shows who paid, for which home, for which dates and how much. The landlord or agent signs it.',
    'Tenants can fill it in and ask the landlord to sign. Start a new one each time you pay, and the names, address and rent carry over.',
  ],
  faq: [
    ['Why would I need one?', 'Some countries, including Nigeria and India, give tax relief on rent and may ask for proof. Visa offices, lenders and new landlords ask for it too.'],
    ['Can a tenant sign it?', 'No. It is the landlord or agent confirming they were paid, so they must sign. Never fill in rent that was not paid.'],
    ['Does it need a stamp?', 'In some places, yes, above a certain amount. Check the rule where you live.'],
  ],
};
