import { jamb } from '@/lib/calc';
import { samplePage } from '@/lib/tool';
import type { Content } from '../types';
import { jambInput, tool } from './tool';

const j = jamb(jambInput(samplePage(tool)));

export const content: Content = {
  id: 'jamb', slug: 'jamb-aggregate-calculator', group: 'nigeria', words: 'utme admission university post-utme cut off',
  name: 'JAMB aggregate calculator',
  short: "Combine UTME, post-UTME and O'level into one score.",
  title: "JAMB Aggregate Calculator: UTME, Post-UTME and O'level",
  description: "Work out your admission aggregate from JAMB, post-UTME and O'level results, using the formula your school publishes.",
  how: [
    "Schools combine your scores in different ways. Each one gives a share to JAMB, to the post-UTME test and sometimes to O'level grades. Set the shares to match the formula your school publishes.",
    'Your JAMB score is divided by 400 and multiplied by its share. At a 50% share, that is the same as dividing your score by 8.',
  ],
  example: `With 260 in JAMB, 65 out of 100 in post-UTME and a 50:50 formula, JAMB gives ${j.jamb} and post-UTME gives ${j.post}, for an aggregate of ${j.total}.`,
  faq: [
    ['Which formula does my school use?', 'Check the current admission notice on the school website. Formulas change between sessions, so a figure from last year may be wrong.'],
    ["How are O'level points counted?", 'Many schools give a set number of points for each grade in five relevant subjects. Enter your total and the highest total possible under the chart your school uses.'],
    ['Does a high aggregate guarantee admission?', 'No. Cut-off marks differ by course, and catchment area, quota and subject combination also matter.'],
  ],
};
