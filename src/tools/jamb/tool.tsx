import { Bars, Big } from '@/components/result';
import { jamb } from '@/lib/calc';
import { tidyNumber, type Errors, type Parsed } from '@/lib/fields';
import type { CalculatorDef } from '@/lib/tool';

export const jambInput = ({ n }: Parsed) => ({ jamb: n.jamb, post: n.post, postMax: n.postMax, olevel: n.olevel, olevelMax: n.olevelMax, jambShare: n.jambShare, postShare: n.postShare, olevelShare: n.olevelShare });

export const tool: CalculatorDef = {
  id: 'jamb',
  kind: 'calculator',
  fields: [
    { id: 'jamb', label: 'JAMB (UTME) score out of 400', kind: 'number', initial: '260', max: 400, wide: true },
    { id: 'post', label: 'Post-UTME score', kind: 'number', initial: '65' },
    { id: 'postMax', label: 'Post-UTME marked out of', kind: 'number', initial: '100', min: 1, max: 1000 },
    { id: 'olevel', label: "O'level points", kind: 'number', initial: '0' },
    { id: 'olevelMax', label: "Most O'level points possible", kind: 'number', initial: '20', min: 1, max: 1000 },
    { id: 'jambShare', label: 'JAMB share (%)', kind: 'percent', initial: '50' },
    { id: 'postShare', label: 'Post-UTME share (%)', kind: 'percent', initial: '50' },
    { id: 'olevelShare', label: "O'level share (%)", kind: 'percent', initial: '0' },
  ],
  check: ({ n }) => {
    const errors: Errors = {};
    if (n.post > n.postMax) errors.post = `This cannot be more than ${tidyNumber(n.postMax)}, the most possible.`;
    if (n.olevel > n.olevelMax) errors.olevel = `This cannot be more than ${tidyNumber(n.olevelMax)}, the most possible.`;
    const shares = n.jambShare + n.postShare + n.olevelShare;
    if (Math.abs(shares - 100) > 0.01) errors.jambShare = `The three shares add up to ${tidyNumber(shares)}%. They should add up to 100%.`;
    return errors;
  },
  headline: (p) => `Your aggregate is ${jamb(jambInput(p)).total.toFixed(2)} out of 100.`,
  Result: ({ p }) => {
    const r = jamb(jambInput(p));
    const bars: [string, number, string][] = [['JAMB', r.jamb, r.jamb.toFixed(2)], ['Post-UTME', r.post, r.post.toFixed(2)], ["O'level", r.olevel, r.olevel.toFixed(2)]];
    return (
      <>
        <Big label="Your aggregate" value={r.total.toFixed(2)} note="out of 100" />
        <Bars items={bars.filter((_, i) => i < 2 || p.n.olevelShare > 0)} />
      </>
    );
  },
};
