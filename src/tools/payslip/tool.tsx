import { Gap, List, Multiline, Table } from '@/components/result';
import { payslip } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { longDate, money } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';
import { currencyField, DocHeader, logoField } from '../sales';

const result = ({ rows }: Parsed) => payslip(rows.map((r) => ({ type: r.s.type, amount: r.n.amount })));

export const tool: DocumentDef = {
  id: 'payslip',
  kind: 'document',
  noun: 'payslip',
  fields: [
    { id: 'employer', label: 'Employer', kind: 'area', example: 'Northwind Bakery\nLeeds, UK', required: true },
    { id: 'name', label: 'Employee', kind: 'text', example: 'Sam Lee', required: true },
    { id: 'role', label: 'Job title', kind: 'text', example: 'Baker' },
    { id: 'from', label: 'Pay period from', kind: 'date', example: '2026-06-01', required: true },
    { id: 'until', label: 'Pay period until', kind: 'date', example: '2026-06-30', required: true },
    { id: 'date', label: 'Payment date', kind: 'date', example: '2026-06-30', required: true },
    currencyField,
    { id: 'staffNo', label: 'Staff or tax number (optional)', kind: 'text', example: '', more: true, wide: true },
    { ...logoField, more: true },
  ],
  rows: {
    label: 'Pay and deductions', add: 'Add line', noun: 'line',
    columns: 'grid-cols-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1.4fr)_auto]',
    fields: [
      { id: 'desc', label: 'Description', kind: 'text', required: true },
      { id: 'type', label: 'Type', kind: 'select', initial: 'pay', options: { pay: 'Pay', deduction: 'Deduction' } },
      { id: 'amount', label: 'Amount', kind: 'money', required: true },
    ],
    example: [{ desc: 'Basic salary', type: 'pay', amount: '2,400' }, { desc: 'Overtime', type: 'pay', amount: '150' }, { desc: 'Income tax', type: 'deduction', amount: '310' }, { desc: 'Pension', type: 'deduction', amount: '120' }],
  },
  dates: { date: 0 },
  check: (p): Record<string, string> => {
    if (p.s.from && p.s.until && p.s.until < p.s.from) return { until: 'This is before the start date.' };
    return result(p).net < 0 ? { 'row0-amount': 'Deductions are more than the pay.' } : {};
  },
  docLabel: (v) => [v.name || 'No name yet', longDate(String(v.date))].filter(Boolean).join(' · '),
  keep: ['employer', 'name', 'role', 'cur', 'staffNo', 'logo'],
  keepRows: true,
  headline: (p) => `Net pay ${money(p.cur, result(p).net)}.`,
  Result: ({ p }) => {
    const { s, rows, cur } = p;
    const r = result(p);
    const table = (type: string) => rows.filter((x) => x.s.type === type).map((x) => [x.s.desc || <Gap key="d">Description</Gap>, money(cur, x.n.amount)]);
    return (
      <>
        <DocHeader title="Payslip" logo={s.logo}><p><Multiline text={s.employer} gap="Employer" /></p></DocHeader>
        <List items={[
          ['Employee', s.name || <Gap key="n">Name</Gap>],
          s.role && ['Job title', s.role],
          s.staffNo && ['Staff or tax number', s.staffNo],
          ['Pay period', s.from && s.until ? `${longDate(s.from)} to ${longDate(s.until)}` : <Gap key="p">Dates</Gap>],
          longDate(s.date) && ['Paid on', longDate(s.date)],
        ]} />
        <Table head={['Pay', `Amount (${cur})`]} rows={table('pay')} />
        {rows.some((x) => x.s.type === 'deduction') && <Table head={['Deductions', `Amount (${cur})`]} rows={table('deduction')} />}
        <List items={[['Total pay', money(cur, r.pay)], ['Total deductions', money(cur, r.deductions)], [<b key="l">Net pay</b>, <b key="v" data-testid="answer">{money(cur, r.net)}</b>]]} />
      </>
    );
  },
};
