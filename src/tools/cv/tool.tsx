import { Gap } from '@/components/result';
import { lines } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';

const Heading = ({ children }: { children: string }) => <h3 className="mt-4.5 mb-2 border-b-[1.5px] pb-1 text-lg font-bold">{children}</h3>;

export const tool: DocumentDef = {
  id: 'cv',
  kind: 'document',
  noun: 'CV',
  fields: [
    { id: 'name', label: 'Full name', kind: 'text', example: 'Amara Osei', required: true },
    { id: 'title', label: 'Job title', kind: 'text', example: 'Customer support specialist' },
    { id: 'contact', label: 'Phone, email, city', kind: 'text', example: 'amara@example.com, Toronto', required: true, wide: true },
    { id: 'summary', label: 'Summary', kind: 'area', example: 'Support specialist with four years in fintech and retail. Known for clear writing and quick, calm problem solving.' },
    { id: 'skills', label: 'Skills, separated by commas', kind: 'area', example: 'Zendesk, Live chat, Excel, Conflict resolution, French and English' },
    { id: 'edu', label: 'Education, one per line', kind: 'area', example: 'BSc Mass Communication, second class upper, 2021' },
  ],
  rows: {
    label: 'Work experience', add: 'Add job', noun: 'job',
    fields: [
      { id: 'role', label: 'Role', kind: 'text', wide: true },
      { id: 'org', label: 'Company', kind: 'text' },
      { id: 'when', label: 'Dates', kind: 'text' },
      { id: 'did', label: 'What you achieved, one per line', kind: 'area' },
    ],
    example: [
      { role: 'Support specialist', org: 'Paylane', when: '2023 to now', did: 'Handled about 60 chats a day\nWrote 25 help articles that cut repeat questions' },
      { role: 'Customer assistant', org: 'Citymart', when: '2021 to 2023', did: 'Trained four new staff on returns and refunds' },
    ],
  },
  docLabel: (v) => [v.name || 'No name yet', v.title].filter(Boolean).join(' · '),
  keep: 'all',
  headline: () => 'CV updated.',
  Result: ({ p: { s, rows } }) => {
    const jobs = rows.filter((r) => Object.values(r.s).some((v) => v.trim()));
    return (
      <>
        <h2 className="mb-2 text-3xl font-bold">{s.name || <Gap>Your name</Gap>}</h2>
        {s.title && <p>{s.title}</p>}
        <p>{s.contact || <Gap>Phone, email, city</Gap>}</p>
        {s.summary.trim() && <><Heading>Summary</Heading><p>{s.summary}</p></>}
        {jobs.length > 0 && <Heading>Experience</Heading>}
        {jobs.map((r, i) => (
          <div key={i} className="mb-3 break-inside-avoid">
            <p><b>{r.s.role}</b>{r.s.role && r.s.org && ', '}{r.s.org}</p>
            {r.s.when && <p>{r.s.when}</p>}
            <ul className="list-disc pl-5">{lines(r.s.did).map((x, k) => <li key={k}>{x}</li>)}</ul>
          </div>
        ))}
        {s.skills.trim() && <><Heading>Skills</Heading><p>{s.skills}</p></>}
        {s.edu.trim() && <><Heading>Education</Heading>{lines(s.edu).map((x, k) => <p key={k}>{x}</p>)}</>}
      </>
    );
  },
};
