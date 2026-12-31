import type { Content } from '../types';

export const content: Content = {
  id: 'contract', slug: 'freelance-contract-generator', group: 'work', document: true, words: 'agreement template client terms',
  name: 'Freelance contract generator',
  short: 'Put scope, payment and changes in writing in minutes.',
  title: 'Free Freelance Contract Template and Generator',
  description: 'Create a simple freelance contract covering scope, deposit, payment, changes and ownership, ready to print and sign.',
  how: [
    'Most freelance disputes are about scope and payment, so this template is built around them. It names what you will deliver, when each part is paid, how many changes are included and when ownership passes to the client.',
    'Be specific in the delivery box. “A five-page website” can be checked; “a modern website” cannot.',
    'This is a general template, not legal advice. Have a lawyer review it for large or unusual jobs.',
  ],
  faq: [
    ['Is a simple written agreement valid?', 'In many places a clear agreement accepted by both sides can be binding, even by email. Rules differ by country and by type of work, so check with a lawyer when the stakes are high.'],
    ['Who owns the work before payment?', 'Under this template you do. Ownership passes to the client only when the full fee is paid.'],
    ['What if the client keeps asking for changes?', 'The contract includes a set number of rounds. After that, extra work is quoted and agreed in writing before you start it.'],
  ],
};
