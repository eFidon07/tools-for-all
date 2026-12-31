import { percent } from '@/lib/format';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { result, tool } from './tool';

const r = result(samplePage(tool));

export const content: Content = {
  id: 'exam', slug: 'final-exam-calculator', group: 'study',
  name: 'Final exam calculator',
  short: 'Find the mark you need in the exam to get your grade.',
  title: 'Final Exam Calculator: What Mark Do I Need?',
  description: 'Enter your mark so far and how much the final exam counts for, and see the score you need to get the grade you want.',
  words: 'final grade test pass mark coursework',
  how: ['Your coursework is worth everything the exam is not. The calculator works out how many marks you have already earned towards the final result, then how much of the exam you need to cover the rest.'],
  example: `With 72% so far and an exam that counts for 40%, you have already earned ${percent(r.banked)}. To finish on 75% you need ${percent(r.needed)} in the exam.`,
  faq: [
    ['How do I work out my mark so far?', 'Multiply each mark by what it counts for, add them up, then divide by the total those pieces count for. If everything so far counts the same, take a plain average.'],
    ['What if there are two exams?', 'Add their shares together and treat them as one. The answer is the average you need across both.'],
  ],
};
