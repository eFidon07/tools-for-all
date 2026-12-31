import type { Content } from '../types';

export const content: Content = {
  id: 'receipt', slug: 'receipt-generator', group: 'work', document: true,
  name: 'Receipt maker',
  short: 'Give a client proof that they paid you.',
  title: 'Free Receipt Generator: Proof of Payment in Any Currency',
  description: 'Make a payment receipt with your logo in any currency, then print it or save it as a PDF. Create one straight from an invoice.',
  words: 'payment proof paid cash',
  how: [
    'A receipt shows who paid, how much, when and what for. Send one as soon as the money arrives, and keep a copy for your own records.',
    'If you made the invoice here, open it and choose “Make a receipt”. The client and the amount are filled in for you.',
  ],
  faq: [
    ['What is the difference between an invoice and a receipt?', 'An invoice asks for money. A receipt confirms that it arrived.'],
    ['Does a receipt need to show tax?', 'If you are registered for VAT or GST, your country may need the tax shown on its own line. In that case send a full tax invoice marked as paid.'],
  ],
};
