import type { Content, GroupId } from './types';
import { content as paye } from './paye/content';
import { content as rent } from './rent/content';
import { content as loan } from './loan/content';
import { content as duty } from './duty/content';
import { content as rate } from './rate/content';
import { content as invoice } from './invoice/content';
import { content as contract } from './contract/content';
import { content as cgpa } from './cgpa/content';
import { content as jamb } from './jamb/content';
import { content as cv } from './cv/content';

/** Order here is the order on the site. */
export const contents: Content[] = [paye, rent, loan, duty, rate, invoice, contract, cgpa, jamb, cv];

export const groups: { id: GroupId; nav: string; name: string; text: string }[] = [
  { id: 'money', nav: 'Money', name: 'Money in Nigeria', text: 'Know the real figure before you sign, borrow or import.' },
  { id: 'work', nav: 'Freelance', name: 'Freelance work', text: 'Price the job, agree the terms, send the bill.' },
  { id: 'study', nav: 'School and career', name: 'School and career', text: 'From admission score to first CV.' },
];

export const findTool = (slug: string) => contents.find((c) => c.slug === slug);
