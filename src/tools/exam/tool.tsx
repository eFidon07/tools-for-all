import { Big, List, Note } from '@/components/result';
import { examNeeded } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { percent } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n }: Parsed) => examNeeded({ current: n.current, weight: n.weight, target: n.target });

export const tool: CalculatorDef = {
  id: 'exam',
  kind: 'calculator',
  fields: [
    { id: 'current', label: 'Your mark so far (%)', kind: 'percent', initial: '72', hint: 'The average of everything except the final exam.' },
    { id: 'weight', label: 'The final exam counts for (%)', kind: 'percent', initial: '40', min: 1 },
    { id: 'target', label: 'Mark you want overall (%)', kind: 'percent', initial: '75', wide: true },
  ],
  headline: (p) => {
    const { needed } = result(p);
    return needed > 100 ? 'That mark is out of reach.' : needed <= 0 ? 'You already have it.' : `You need ${percent(needed)} in the exam.`;
  },
  Result: ({ p }) => {
    const r = result(p);
    return (
      <>
        {r.needed > 100 ? <Big label="Out of reach" value={percent(r.needed)} note="is what you would need in the exam" />
          : r.needed <= 0 ? <Big label="You already have it" value="0%" note="is enough in the exam" />
          : <Big label="You need in the exam" value={percent(r.needed)} />}
        <List items={[['Already earned', percent(r.banked)], ['The best you can finish with', percent(r.best)]]} />
        <Note>Some courses also set a minimum mark for the exam itself.</Note>
      </>
    );
  },
};
