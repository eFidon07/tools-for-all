import type { Content } from '../types';

export const content: Content = {
  id: 'group', slug: 'group-savings-calculator', group: 'money',
  name: 'Group savings planner',
  short: 'Plan a savings circle: who pays what, and when you collect.',
  title: 'Group Savings Calculator: Plan a Savings Circle or ROSCA',
  description: 'Plan a rotating savings group or savings circle, such as a tanda, susu or chit fund. See the pot, your turn and what is left to pay.',
  words: 'tanda susu chit fund paluwagan stokvel chama committee ajo esusu hui kye rosca savings circle',
  how: [
    'In a savings circle, everyone pays the same amount each round and one person takes the whole pot. It carries on until everyone has had a turn. The idea is known around the world: tanda in Mexico, susu in the Caribbean, chit fund in India, paluwagan in the Philippines, stokvel in South Africa and ajo in Nigeria.',
    'People who collect early get money before they have paid it all in. People who collect late are saving with the group.',
  ],
  example: 'Ten people paying $100 a month share a pot of $1,000. If your turn is fourth, you have paid in $400 when you collect it, and pay the other $600 over the next six months.',
  faq: [
    ['What is the main risk?', 'Someone may collect early and stop paying. Keep the group to people who know each other, and write down the order, the dates and what happens if someone misses a payment.'],
    ['Who should collect first?', 'Many groups draw lots, or put people with an urgent need first. Some put the newest members last, since they are not yet known to everyone.'],
    ['Do I earn interest?', 'Normally no. If you are going to collect late, compare it with a savings account.'],
  ],
};
