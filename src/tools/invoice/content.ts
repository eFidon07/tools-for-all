import type { Content } from '../types';

export const content: Content = {
  id: 'invoice', slug: 'invoice-generator', group: 'work', document: true, words: 'bill client payment vat',
  name: 'Invoice generator',
  short: 'Fill it in, check the total, print it or save as PDF.',
  title: 'Free Invoice Generator: Any Currency, No Sign-Up',
  description: 'Make a clean invoice in any currency with your logo and bank details, then print it or save it as a PDF. Turn quotes into invoices and invoices into receipts.',
  how: [
    'A good invoice answers four questions at a glance: who is asking, what for, how much, and how to pay. Give each invoice its own number so you and your client can trace it.',
    'Fill in the form and the invoice updates as you type. When you start another one, your name and bank details carry over and the number goes up by one. Everything stays in your own browser and is never sent to us.',
  ],
  faq: [
    ['What must an invoice include?', 'Your name and address, the client, a unique number, the date, what you did, the amount, any tax and how to pay. Add your tax or VAT number if you are registered.'],
    ['Do I need to charge VAT?', 'It depends on your turnover, what you sell and where the client is. Leave it at 0 unless you are registered, and ask an accountant if unsure.'],
    ['When should payment be due?', 'Seven or 14 days is normal for small jobs. For anything large, take a deposit first and enter it as already paid on the final invoice.'],
  ],
};
