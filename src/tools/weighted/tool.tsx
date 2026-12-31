import { Bars, Big, List, Note } from '@/components/result';
import { weightedGrade } from '@/lib/calc';
import { rowKey, tidyNumber, type Parsed } from '@/lib/fields';
import { percent } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ rows }: Parsed) => weightedGrade(rows.map((r) => ({ score: r.n.score, max: r.n.max, weight: r.n.weight })));
const done = (weight: number) => weight > 99.99;

export const tool: CalculatorDef = {
  id: 'weighted',
  kind: 'calculator',
  fields: [],
  rows: {
    label: 'Your results', add: 'Add result', noun: 'result',
    columns: 'grid-cols-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)_auto]',
    fields: [
      { id: 'name', label: 'Name', kind: 'text' },
      { id: 'score', label: 'Score', kind: 'number', max: 1e6 },
      { id: 'max', label: 'Out of', kind: 'number', initial: '100', min: 0.01, max: 1e6 },
      { id: 'weight', label: 'Counts (%)', kind: 'percent' },
    ],
    example: [
      { name: 'Coursework', score: '42', max: '50', weight: '30' },
      { name: 'Midterm', score: '68', max: '100', weight: '20' },
      { name: 'Final exam', score: '75', max: '100', weight: '50' },
    ],
  },
  check: (p): Record<string, string> => {
    const over = p.rows.findIndex((r) => r.n.score > r.n.max);
    if (over >= 0) return { [rowKey(over, 'score')]: `This is more than ${tidyNumber(p.rows[over].n.max)}, the most possible.` };
    const { weight } = result(p);
    return p.rows.length && weight > 100.01 ? { [rowKey(p.rows.length - 1, 'weight')]: `These add up to ${tidyNumber(weight)}%. They cannot be more than 100%.` } : {};
  },
  headline: (p) => {
    const r = result(p);
    return !r.weight ? 'Enter what each result counts for.' : `Your ${done(r.weight) ? 'overall grade' : 'average so far'} is ${percent(r.average)}.`;
  },
  Result: ({ p }) => {
    const r = result(p);
    if (!r.weight) return <p className="font-semibold">Enter each score and what it counts for to see your grade.</p>;
    return (
      <>
        <Big label={done(r.weight) ? 'Your overall grade' : 'Your average so far'} value={percent(r.average)} />
        <Bars items={p.rows.map((x, i) => [x.s.name || `Result ${i + 1}`, r.parts[i], `${r.parts[i].toFixed(1)} of ${tidyNumber(x.n.weight)}`])} />
        {!done(r.weight) && (
          <>
            <List items={[['Already earned', percent(r.earned)], ['Still to be marked', percent(100 - r.weight)], ['The best you can finish with', percent(r.earned + 100 - r.weight)]]} />
            <Note>The final exam calculator shows what you need in the part that is left.</Note>
          </>
        )}
      </>
    );
  },
};
