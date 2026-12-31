import { Big, List, Note } from '@/components/result';
import { gpaTarget } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { count } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n }: Parsed) => gpaTarget({ current: n.current, done: n.done, left: n.left, target: n.target });
// Rounded up, because an average just under the target is a miss.
const up = (v: number) => (Math.ceil(v * 100 - 1e-6) / 100).toFixed(2);

export const tool: CalculatorDef = {
  id: 'target',
  kind: 'calculator',
  fields: [
    { id: 'max', label: 'Highest grade point at your school', kind: 'select', initial: '4', options: { 4: '4.0', 4.3: '4.3', 5: '5.0', 7: '7.0', 10: '10' } },
    { id: 'target', label: 'Average you want to finish with', kind: 'number', initial: '3.5', max: 10 },
    { id: 'current', label: 'Your average now', kind: 'number', initial: '3.2', max: 10 },
    { id: 'done', label: 'Credits or units done', kind: 'number', initial: '60', max: 2000 },
    { id: 'left', label: 'Credits or units left', kind: 'number', initial: '60', min: 0.5, max: 2000, wide: true },
  ],
  check: ({ n, s }): Record<string, string> => {
    const over = `This cannot be more than ${s.max}.`;
    if (n.target > Number(s.max)) return { target: over };
    if (n.current > Number(s.max)) return { current: over };
    return {};
  },
  headline: (p) => {
    const r = result(p);
    return r.needed > Number(p.s.max) ? 'That target is out of reach.' : r.needed <= 0 ? 'You will reach it whatever happens.' : `You need to average ${up(r.needed)} from here.`;
  },
  Result: ({ p }) => {
    const r = result(p);
    const max = Number(p.s.max);
    return (
      <>
        {r.needed > max ? <Big label="Out of reach" value={up(r.needed)} note={`is the average you would need, and the most possible is ${max}`} />
          : r.needed <= 0 ? <Big label="You are there" value="Safe" note="You reach the target whatever happens from here" />
          : <Big label="Average you need from here" value={up(r.needed)} note={`over ${count(p.n.left, 1)} more credits`} />}
        <List items={[['The best you can finish with', (Math.floor(r.best(max) * 100 + 1e-6) / 100).toFixed(2)], ['Your average now', p.n.current.toFixed(2)]]} />
        {r.needed > 0 && r.needed <= max && <Note>{r.needed > p.n.current ? 'You need to do better than your average so far. Courses with more credits help most.' : 'Keep up what you have been doing and you will make it.'}</Note>}
      </>
    );
  },
};
