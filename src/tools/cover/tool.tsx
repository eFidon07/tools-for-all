import { Gap } from '@/components/result';
import { longDate } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';

export const tool: DocumentDef = {
  id: 'cover',
  kind: 'document',
  noun: 'cover letter',
  fields: [
    { id: 'name', label: 'Your name', kind: 'text', example: 'Amara Osei', required: true },
    { id: 'contact', label: 'Phone, email, city', kind: 'text', example: 'amara@example.com, Toronto', required: true },
    { id: 'role', label: 'Job you want', kind: 'text', example: 'Customer Support Lead', required: true },
    { id: 'company', label: 'Company', kind: 'text', example: 'Northwind', required: true },
    { id: 'person', label: 'Who will read it', kind: 'text', example: 'Ms Patel', hint: 'Leave blank if you do not know.' },
    { id: 'date', label: 'Date', kind: 'date' },
    { id: 'why', label: 'Why this company', kind: 'area', example: 'Your team answers every customer within an hour, and I would like to help you keep that promise as you grow.', required: true, hint: 'One or two sentences only you could write.' },
    { id: 'proof', label: 'Your best result, with a number', kind: 'area', example: 'In my current role I cut the average reply time from nine hours to two, while the number of customers doubled.', required: true },
    { id: 'fit', label: 'How that helps them', kind: 'area', example: 'I would bring the same approach to your support desk, starting with the questions that come up most.' },
  ],
  dates: { date: 0 },
  docLabel: (v) => [v.company || 'No company yet', v.role].filter(Boolean).join(' · '),
  keep: ['name', 'contact', 'proof'],
  headline: () => 'Cover letter updated.',
  Result: ({ p: { s } }) => (
    <div className="space-y-4">
      <p><b className="text-xl">{s.name || <Gap>Your name</Gap>}</b><br />{s.contact || <Gap>Phone, email, city</Gap>}</p>
      {longDate(s.date) && <p>{longDate(s.date)}</p>}
      <p>Dear {s.person || 'Hiring Manager'},</p>
      <p>I am writing to apply for the position of {s.role || <Gap>job</Gap>} at {s.company || <Gap>company</Gap>}. {s.why || <Gap>why this company</Gap>}</p>
      <p>{s.proof || <Gap>your best result, with a number</Gap>}</p>
      {s.fit && <p>{s.fit}</p>}
      <p>My CV is attached. I would welcome the chance to talk about the role, and I am happy to work around your schedule.</p>
      <p>Yours sincerely,<br />{s.name || <Gap>Your name</Gap>}</p>
    </div>
  ),
};
