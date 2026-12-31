import { percent } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));

export const content: Content = {
  id: 'weighted', slug: 'weighted-grade-calculator', group: 'study',
  name: 'Weighted grade calculator',
  short: 'Combine coursework, tests and exams into one grade.',
  title: 'Weighted Grade Calculator: Coursework, Tests and Exams',
  description: 'Combine scores that count for different amounts into one grade. Works for course grades, entrance exams and admission scores in any country.',
  words: 'average mark percentage admission entrance exam aggregate score course coursework',
  how: [
    'Scores rarely count equally. Each one is turned into a share of its own maximum, then multiplied by how much it counts for. Adding the parts gives your grade.',
    'If some results are not in yet, leave them out. You will see your average so far and the best you can still finish with.',
    'Universities often combine an entrance exam, school grades and an interview in the same way. Enter each with the share the university publishes.',
  ],
  example: `With 42 out of 50 counting 30%, 68 out of 100 counting 20% and 75 out of 100 counting 50%, the parts are ${r.parts.map((x) => x.toFixed(1)).join(', ')}. Together that is ${percent(r.average)}.`,
  faq: [
    ['Where do I find what each part counts for?', 'In the course outline or syllabus. For admissions, look at the current notice from the university, since the shares can change from year to year.'],
    ['How do I turn the result into a letter or class?', 'Use the table your school publishes. The same percentage can be an A in one country and a B in another.'],
    ['Can I use it for a year average?', 'Yes. Enter each course as a result and use its share of the credits for what it counts.'],
  ],
};
