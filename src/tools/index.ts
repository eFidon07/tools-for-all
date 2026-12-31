import type { Content, GroupId } from './types';
import { content as takehome } from './takehome/content';
import { content as loan } from './loan/content';
import { content as savings } from './savings/content';
import { content as vat } from './vat/content';
import { content as split } from './split/content';
import { content as group } from './group/content';
import { content as rent } from './rent/content';
import { content as rentreceipt } from './rentreceipt/content';
import { content as power } from './power/content';
import { content as rate } from './rate/content';
import { content as selftax } from './selftax/content';
import { content as quote } from './quote/content';
import { content as invoice } from './invoice/content';
import { content as receipt } from './receipt/content';
import { content as contract } from './contract/content';
import { content as payslip } from './payslip/content';
import { content as margin } from './margin/content';
import { content as landed } from './landed/content';
import { content as cgpa } from './cgpa/content';
import { content as target } from './target/content';
import { content as weighted } from './weighted/content';
import { content as exam } from './exam/content';
import { content as offers } from './offers/content';
import { content as cv } from './cv/content';
import { content as cover } from './cover/content';

/** Order here is the order on the site. */
export const contents: Content[] = [
  takehome, loan, savings, vat, split, group, rent, rentreceipt, power,
  rate, selftax, quote, invoice, receipt, contract, payslip, margin, landed,
  cgpa, target, weighted, exam, offers, cv, cover,
];

export const groups: { id: GroupId; nav: string; name: string; text: string }[] = [
  { id: 'money', nav: 'Money', name: 'Money and home', text: 'Know the real figure before you sign, borrow or spend.' },
  { id: 'work', nav: 'Business', name: 'Freelance and business', text: 'Price the job, agree the terms, send the bill.' },
  { id: 'study', nav: 'Study and career', name: 'Study and career', text: 'From your next exam to your next job.' },
];

export const findTool = (slug: string) => contents.find((c) => c.slug === slug);
