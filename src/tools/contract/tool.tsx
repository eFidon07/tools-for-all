import type { ReactNode } from 'react';
import { Gap } from '@/components/result';
import { longDate, plural } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';

export const tool: DocumentDef = {
  id: 'contract',
  kind: 'document',
  noun: 'contract',
  fields: [
    { id: 'freelancer', label: 'Freelancer', kind: 'text', example: 'Juniper Studio', required: true },
    { id: 'client', label: 'Client', kind: 'text', example: 'Northwind Bakery', required: true },
    { id: 'date', label: 'Start date', kind: 'date' },
    { id: 'end', label: 'Delivery date', kind: 'date' },
    { id: 'work', label: 'What you will deliver', kind: 'area', example: 'A five-page website with an online order form, on desktop and mobile.', required: true },
    { id: 'fee', label: 'Total fee (with currency)', kind: 'text', example: '$1,200', required: true },
    { id: 'deposit', label: 'Deposit before work starts (%)', kind: 'percent', initial: '50' },
    { id: 'days', label: 'Days to pay each invoice', kind: 'number', initial: '7', min: 1, max: 365, whole: true },
    { id: 'revisions', label: 'Rounds of changes included', kind: 'number', initial: '2', max: 100, whole: true },
    { id: 'notice', label: 'Days of notice to cancel', kind: 'number', initial: '14', min: 1, max: 365, whole: true },
    { id: 'law', label: 'Governing law', kind: 'text', example: 'England and Wales', required: true, hint: 'Usually the country or state where you work.' },
  ],
  dates: { date: 0, end: 28 },
  check: (p): Record<string, string> => (p.s.date && p.s.end && p.s.end < p.s.date ? { end: 'This is before the start date.' } : {}),
  docLabel: (v) => `${v.client || 'No client yet'}${v.date ? ` · ${longDate(String(v.date))}` : ''}`,
  keep: ['freelancer', 'deposit', 'days', 'revisions', 'notice', 'law'],
  headline: () => 'Contract updated.',
  Result: ({ p: { n, s } }) => {
    const fill = (v: string, gap: string) => v.trim() || <Gap>{gap}</Gap>;
    const clauses: [string, ReactNode][] = [
      ['The parties', <>This agreement is between {fill(s.freelancer, 'freelancer name')} (“the Freelancer”) and {fill(s.client, 'client name')} (“the Client”).{s.date && ` It starts on ${longDate(s.date)}.`}</>],
      ['The work', <>The Freelancer will deliver: {fill(s.work, 'what you will deliver')}</>],
      ['Timing', <>{s.end ? `Delivery is due by ${longDate(s.end)}.` : 'The parties will agree a delivery date in writing.'} If the Client is late with content, access or feedback, the date moves by the same number of days.</>],
      ['Fee and payment', <>The total fee is {fill(s.fee, 'fee')}. {n.deposit ? `${n.deposit}% is due before work starts${n.deposit < 100 ? ', and the rest on delivery' : ''}.` : 'It is due on delivery.'} Each invoice is payable within {plural(n.days, 'day')}. The Freelancer may pause work while an invoice is overdue.</>],
      ['Changes', <>The fee covers {plural(n.revisions, 'round')} of changes to the agreed work. Anything beyond that, or outside the work described above, will be quoted and agreed in writing first.</>],
      ['Ownership', 'The Freelancer owns the work until the full fee is paid. Ownership of the final deliverables then passes to the Client. The Freelancer may show the finished work in a portfolio unless the Client objects in writing.'],
      ['Confidentiality', 'Each party will keep private information received from the other confidential and use it only for this work.'],
      ['Ending the agreement', <>Either party may end this agreement with {plural(n.notice, 'day')} of written notice. The Client will pay for all work done up to that date.</>],
      ['Governing law', <>This agreement is governed by the laws of {fill(s.law, 'country')}. The parties will first try to settle any dispute by talking in good faith.</>],
    ];
    return (
      <>
        <h2 className="mb-3 text-3xl font-bold">Freelance service agreement</h2>
        <ol className="list-decimal space-y-2.5 pl-5">
          {clauses.map(([title, body]) => <li key={title} className="break-inside-avoid"><b>{title}.</b> {body}</li>)}
        </ol>
        <div className="mt-13 grid grid-cols-2 gap-5 text-sm break-inside-avoid">
          <p className="border-t pt-1.5">Freelancer signature and date</p>
          <p className="border-t pt-1.5">Client signature and date</p>
        </div>
      </>
    );
  },
};
