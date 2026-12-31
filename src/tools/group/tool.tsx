import { Big, List, Note } from '@/components/result';
import { groupSavings } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { count, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n, s }: Parsed) => groupSavings({ members: n.members, amount: n.amount, every: s.every, turn: n.turn, fee: n.fee });
const EVERY: Record<string, string> = { week: 'week', fortnight: 'two weeks', month: 'month' };
const months = (v: number) => (v < 1 ? 'Under a month' : `About ${count(v, 1)} ${v === 1 ? 'month' : 'months'}`);

export const tool: CalculatorDef = {
  id: 'group',
  kind: 'calculator',
  fields: [
    { id: 'members', label: 'People in the group', kind: 'number', initial: '10', min: 2, max: 500, whole: true },
    { id: 'amount', label: 'Each person pays ({cur})', kind: 'money', initial: '100' },
    { id: 'every', label: 'Every', kind: 'select', initial: 'month', options: { week: 'Week', fortnight: 'Two weeks', month: 'Month' } },
    { id: 'turn', label: 'Your turn to collect', kind: 'number', initial: '4', min: 1, max: 500, whole: true, hint: '1 means you collect first.' },
    { id: 'fee', label: 'Organiser fee (% of the pot)', kind: 'percent', initial: '0' },
  ],
  check: (p): Record<string, string> => (p.n.turn > p.n.members ? { turn: `There are only ${p.n.members} turns.` } : {}),
  headline: (p) => `You collect ${whole(p.cur, result(p).payout)}.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => whole(p.cur, v);
    return (
      <>
        <Big label="You collect" value={m(r.payout)} note={`in round ${p.n.turn} of ${p.n.members}, one round every ${EVERY[p.s.every]}`} />
        <List items={[
          ['You pay in overall', m(r.paidIn)],
          p.n.fee > 0 && ['Organiser fee', m(r.fee)],
          ['Paid in by your turn', m(r.before)],
          ['Still to pay after your turn', m(r.after)],
          ['Wait until your turn', months(r.wait)],
          ['The group finishes in', months(r.months)],
        ]} />
        <Note>{r.payout >= r.before ? 'Collecting early works like a loan from the group with no interest.' : 'After the fee, you collect less than you have paid in by then.'}</Note>
      </>
    );
  },
};
