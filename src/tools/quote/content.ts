import type { Content } from '../types';

export const content: Content = {
  id: 'quote', slug: 'quote-generator', group: 'work', document: true,
  name: 'Quote maker',
  short: 'Send a clear price, then turn it into an invoice.',
  title: 'Free Quote Generator: Make a Quotation or Estimate',
  description: 'Make a professional quote in any currency, save it as a PDF, and turn it into an invoice in one click when the client says yes.',
  words: 'quotation estimate proforma price client',
  how: [
    'A quote tells the client what they get and what it costs before any work starts. List each part of the job on its own line, so it is clear what drops off if they want to spend less.',
    'When the client agrees, choose “Turn into an invoice”. The client, items and prices carry over.',
  ],
  faq: [
    ['Is a quote the same as an estimate?', 'Not quite. A quote is normally a fixed price once it is accepted. An estimate is a best guess that can change. Say which one you are giving.'],
    ['How long should a quote last?', 'Thirty days is common. An end date protects you if your costs go up.'],
  ],
};
