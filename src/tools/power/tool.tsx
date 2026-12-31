import { Bars, Big, List, Note } from '@/components/result';
import { power } from '@/lib/calc';
import type { Field, Parsed } from '@/lib/fields';
import { count, duration, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n }: Parsed) => power({
  daily: n.daily, grid: n.grid, fuel: n.fuel, litres: n.litres, upkeep: n.upkeep, generator: n.generator, generatorYears: n.generatorYears, solar: n.solar, solarYears: n.solarYears, solarUpkeep: n.solarUpkeep / 12,
});
export function cheapest(p: Parsed) {
  const r = result(p);
  return ([['Grid', r.grid], ['Solar', r.solar], ...(p.b.compare ? [['Generator', r.generator]] : [])] as [string, number][]).sort((a, b) => a[1] - b[1])[0];
}

const onlyWithGenerator: Field['adapt'] = (v) => ({ hidden: !v.compare });

export const tool: CalculatorDef = {
  id: 'power',
  kind: 'calculator',
  fields: [
    { id: 'daily', label: 'Power you use a day (kWh)', kind: 'number', initial: '10', max: 100000, hint: 'Divide the units on a monthly bill by 30.' },
    { id: 'grid', label: 'Grid price per kWh ({cur})', kind: 'money', initial: '0.20' },
    { id: 'solar', label: 'Cost of a solar system ({cur})', kind: 'money', initial: '6,000', hint: 'Panels, batteries and fitting, sized for your use.' },
    { id: 'solarYears', label: 'Years solar will last', kind: 'number', initial: '15', min: 1, max: 40 },
    { id: 'solarUpkeep', label: 'Solar upkeep per year ({cur})', kind: 'money', initial: '60', wide: true },
    { id: 'compare', label: 'Compare a generator too', kind: 'check' },
    { id: 'fuel', label: 'Fuel price per litre ({cur})', kind: 'money', initial: '1.20', hint: 'A US gallon is 3.79 litres.', adapt: onlyWithGenerator },
    { id: 'generator', label: 'Cost of a generator ({cur})', kind: 'money', initial: '700', adapt: onlyWithGenerator },
    { id: 'litres', label: 'Fuel used per kWh (litres)', kind: 'number', initial: '0.5', max: 10, hint: 'About 0.3 for a large diesel one, 0.5 or more for a small petrol one.', adapt: onlyWithGenerator },
    { id: 'upkeep', label: 'Generator servicing per month ({cur})', kind: 'money', initial: '15', adapt: onlyWithGenerator },
    { id: 'generatorYears', label: 'Years a generator will last', kind: 'number', initial: '5', min: 1, max: 40, adapt: onlyWithGenerator },
  ],
  headline: (p) => `${cheapest(p)[0]} is cheapest at ${whole(p.cur, cheapest(p)[1])} a month.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => whole(p.cur, v);
    const [name, cost] = cheapest(p);
    const bars: [string, number, string][] = [['Grid', r.grid, m(r.grid)], ['Solar', r.solar, m(r.solar)], ...(p.b.compare ? [['Generator', r.generator, m(r.generator)] as [string, number, string]] : [])];
    const back = (months: number | null) => (months === null || months > p.n.solarYears * 12 ? 'Not within its life' : duration(months));
    return (
      <>
        <Big label="Cheapest each month" value={name} note={`${m(cost)} a month, with equipment spread over its life`} />
        <Bars items={bars} />
        <List items={[
          ['Units a month', `${count(r.units)} kWh`],
          ['Solar pays for itself against the grid', back(r.vsGrid)],
          p.b.compare && ['Solar pays for itself against a generator', back(r.vsGenerator)],
        ]} />
        <Note>This compares cost only. Solar output depends on your roof and weather, so ask an installer for a yearly estimate.</Note>
      </>
    );
  },
};
