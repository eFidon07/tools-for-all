import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));

export const content: Content = {
  id: 'target', slug: 'gpa-target-calculator', group: 'study',
  name: 'GPA target planner',
  short: 'Find the grades you need to finish where you want.',
  title: 'GPA Target Calculator: What Grades Do I Need?',
  description: 'See the average you need in your remaining courses to finish with the GPA or CGPA you want, and whether it is still possible.',
  words: 'cgpa first class raise grade honours university',
  how: [
    'Your final average is every grade point you earn, divided by all your credits. The planner works out how many points you still need, then spreads them over the credits you have left.',
    'The more credits you have done, the harder the average is to move, so it pays to look at this early.',
  ],
  example: `With an average of 3.2 after 60 credits and 60 to go, you need to average ${r.needed.toFixed(2)} to finish on 3.5.`,
  faq: [
    ['What if it says out of reach?', 'Lower the target until you find the best result still open to you. Then ask your school about retakes, since some replace the old grade.'],
    ['Does my school round up?', 'Some do and some do not. Aim slightly above the line you need.'],
  ],
};
