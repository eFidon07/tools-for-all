import { cgpa } from '@/lib/calc';
import { evaluate, sampleState } from '@/lib/tool';
import type { Content } from '../types';
import { cgpaInput, tool } from './tool';

const g = cgpa(cgpaInput(evaluate(tool, sampleState(tool)).parsed));

export const content: Content = {
  id: 'cgpa', slug: 'cgpa-calculator', group: 'study',
  name: 'CGPA calculator',
  short: 'Work out your GPA and class of degree, on a 5 or 4 scale.',
  title: 'CGPA Calculator for Nigerian Universities (5 and 4 Point)',
  description: 'Work out your GPA, CGPA and class of degree on the 5-point or 4-point scale used by Nigerian universities and polytechnics.',
  how: [
    'Each grade carries points. On the 5-point scale, A is 5, B is 4, C is 3, D is 2, E is 1 and F is 0. Multiply the points by the units of the course, add everything up, and divide by the total units.',
    'For your cumulative figure, enter the CGPA and units you already have. A heavy course moves the result more than a light one, so a 4-unit course deserves more of your time than a 1-unit one.',
  ],
  example: `With A in 3 units, B in 3, A in 2, C in 3 and B in 3, you have ${g.points} points over ${g.units} units. That is a GPA of ${g.gpa.toFixed(2)}, a ${g.degree.toLowerCase()} on the 5-point scale.`,
  faq: [
    ['What CGPA is a first class?', '4.50 and above on the usual 5-point scale, and 3.50 and above on a 4-point scale. Check your own handbook, as some schools set different limits.'],
    ['Do failed courses count?', 'In most schools, yes. An F adds units but no points, which is why carryovers pull the CGPA down. How a retake is counted differs between schools.'],
    ['Is it harder to raise CGPA in final year?', 'Yes. The more units you have done, the less each new semester moves the average.'],
  ],
};
