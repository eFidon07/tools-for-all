import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const g = result(samplePage(tool));

export const content: Content = {
  id: 'cgpa', slug: 'gpa-calculator', group: 'study',
  name: 'GPA and CGPA calculator',
  short: 'Work out your average on the scale your school uses.',
  title: 'GPA and CGPA Calculator: 4.0, 4.3, 5.0 and 10-Point',
  description: 'Work out your GPA or CGPA on the 4.0, 4.3, 5.0 or 10-point scale, with plus and minus grades and earlier terms included.',
  words: 'cgpa grade point average university college semester degree',
  how: [
    'Each grade carries points. Multiply the points by the credits of the course, add everything up, and divide by the total credits. The points for each grade are shown next to it in the list.',
    'For an overall figure, enter the GPA and credits you already have. A course with more credits moves the result more, so a 4-credit course deserves more of your time than a 1-credit one.',
  ],
  example: `With A in 3 credits, B in 3, A in 2, C in 3 and B in 3 on the 4.0 scale, you have ${g.points} points over ${g.units} credits. That is a GPA of ${g.cgpa.toFixed(2)}.`,
  faq: [
    ['What is the difference between GPA and CGPA?', 'GPA is often used for one term and CGPA for every term so far. Some schools use GPA for both.'],
    ['My school uses different points. What do I do?', 'Check the handbook and pick the scale that matches. If your school gives percentages instead of letters, use the weighted grade calculator.'],
    ['Can I convert between scales?', 'Not with a simple sum. Universities and evaluation services use their own tables, so send your original grades and let them convert.'],
    ['Do failed courses count?', 'In most schools, yes. They add credits but no points. How a retake is counted differs between schools.'],
  ],
};
