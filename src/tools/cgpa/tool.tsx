import { Big, List } from '@/components/result';
import { cgpa } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import type { CalculatorDef } from '@/lib/tool';

export const cgpaInput = ({ n, s, rows }: Parsed) => ({ scale: s.scale, previous: n.previous, previousUnits: n.previousUnits, rows: rows.map((r) => ({ units: r.n.units, grade: r.s.grade })) });

export const tool: CalculatorDef = {
  id: 'cgpa',
  kind: 'calculator',
  fields: [
    { id: 'scale', label: 'Grading scale', kind: 'select', initial: '5', options: { 5: '5-point (A = 5)', 4: '4-point (A = 4)' }, wide: true },
    { id: 'previous', label: 'CGPA before this semester', kind: 'number', initial: '0', hint: 'Leave at 0 for your first semester.' },
    { id: 'previousUnits', label: 'Units done before this semester', kind: 'number', initial: '0', max: 1000 },
  ],
  rows: {
    label: 'Courses this semester', add: 'Add course', noun: 'course',
    fields: [
      { id: 'course', label: 'Course', kind: 'text' },
      { id: 'units', label: 'Units', kind: 'number', initial: '', max: 60 },
      { id: 'grade', label: 'Grade', kind: 'select', initial: 'A', options: { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F' } },
    ],
    example: [
      { course: 'MTH 101', units: '3', grade: 'A' },
      { course: 'PHY 101', units: '3', grade: 'B' },
      { course: 'GST 111', units: '2', grade: 'A' },
      { course: 'CSC 101', units: '3', grade: 'C' },
      { course: 'CHM 101', units: '3', grade: 'B' },
    ],
  },
  check: (p): Record<string, string> => {
    if (p.n.previous > Number(p.s.scale)) return { previous: `This cannot be more than ${p.s.scale} on a ${p.s.scale}-point scale.` };
    if (p.n.previous > 0 && p.n.previousUnits === 0) return { previousUnits: 'Enter the units behind your earlier CGPA.' };
    return {};
  },
  headline: (p) => {
    const r = cgpa(cgpaInput(p));
    return r.totalUnits ? `Your CGPA is ${r.cgpa.toFixed(2)}, ${r.degree}.` : 'Enter your course units.';
  },
  Result: ({ p }) => {
    const r = cgpa(cgpaInput(p));
    if (!r.totalUnits) return <p className="font-semibold">Enter the units and grade for each course to see your CGPA.</p>;
    return (
      <>
        <Big label="Your CGPA" value={r.cgpa.toFixed(2)} note={r.degree} />
        <List items={[
          ['GPA this semester', r.gpa.toFixed(2)],
          ['Points this semester', r.points],
          ['Units this semester', r.units],
          ['Total units', r.totalUnits],
        ]} />
      </>
    );
  },
};
