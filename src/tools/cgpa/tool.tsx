import { Big, List } from '@/components/result';
import { cgpa, SCALES } from '@/lib/calc';
import { rowKey, type Parsed } from '@/lib/fields';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n, s, rows }: Parsed) => cgpa({ scale: s.scale, previous: n.previous, previousUnits: n.previousUnits, rows: rows.map((r) => ({ units: r.n.units, grade: r.s.grade })) });

const grades = (scale: string) => Object.fromEntries(Object.entries(SCALES[scale]?.points ?? {}).map(([g, points]) => [g, `${g} (${points})`]));

export const tool: CalculatorDef = {
  id: 'cgpa',
  kind: 'calculator',
  fields: [
    { id: 'scale', label: 'Grading scale', kind: 'select', initial: '4us', options: Object.fromEntries(Object.entries(SCALES).map(([id, x]) => [id, x.name])), wide: true },
    { id: 'previous', label: 'GPA before this term', kind: 'number', initial: '0', hint: 'Leave at 0 for your first term.' },
    { id: 'previousUnits', label: 'Credits done before this term', kind: 'number', initial: '0', max: 1000 },
  ],
  rows: {
    label: 'Courses this term', add: 'Add course', noun: 'course',
    columns: 'grid-cols-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,1.3fr)_auto]',
    fields: [
      { id: 'course', label: 'Course', kind: 'text' },
      { id: 'units', label: 'Credits or units', kind: 'number', initial: '', max: 60 },
      { id: 'grade', label: 'Grade', kind: 'select', initial: 'A', options: {}, adapt: (v) => ({ options: grades(String(v.scale)) }) },
    ],
    example: [
      { course: 'Maths', units: '3', grade: 'A' },
      { course: 'Physics', units: '3', grade: 'B' },
      { course: 'Writing', units: '2', grade: 'A' },
      { course: 'Computing', units: '3', grade: 'C' },
      { course: 'Chemistry', units: '3', grade: 'B' },
    ],
  },
  check: (p): Record<string, string> => {
    const { max, points } = SCALES[p.s.scale];
    const wrong = p.rows.findIndex((r) => !Object.hasOwn(points, r.s.grade));
    if (wrong >= 0) return { [rowKey(wrong, 'grade')]: 'Choose a grade.' };
    if (p.n.previous > max) return { previous: `This cannot be more than ${max} on this scale.` };
    if (p.n.previous > 0 && p.n.previousUnits === 0) return { previousUnits: 'Enter the credits behind your earlier GPA.' };
    return {};
  },
  headline: (p) => {
    const r = result(p);
    return r.totalUnits ? `Your GPA is ${r.cgpa.toFixed(2)}${r.degree ? `, ${r.degree}` : ''}.` : 'Enter your course credits.';
  },
  Result: ({ p }) => {
    const r = result(p);
    if (!r.totalUnits) return <p className="font-semibold">Enter the credits and grade for each course to see your GPA.</p>;
    return (
      <>
        <Big label="Your overall GPA" value={r.cgpa.toFixed(2)} note={r.degree} />
        <List items={[
          ['GPA this term', r.gpa.toFixed(2)],
          ['Grade points this term', r.points],
          ['Credits this term', r.units],
          ['Total credits', r.totalUnits],
        ]} />
      </>
    );
  },
};
