import { paye } from '@/lib/calc';
import { naira } from '@/lib/format';
import { TAX, TAX_INFO } from '@/lib/rates';
import { evaluate, sampleState } from '@/lib/tool';
import type { Content } from '../types';
import { payeInput, tool } from './tool';

const p = paye(payeInput(evaluate(tool, sampleState(tool)).parsed));

export const content: Content = {
  id: 'paye', slug: 'paye-calculator', group: 'money',
  name: 'PAYE and net salary calculator',
  short: 'See your tax and take-home pay under the new tax law.',
  title: 'PAYE Calculator Nigeria: Take-Home Pay Under the New Tax Law',
  description: 'Work out PAYE tax, pension and take-home pay in Nigeria under the Nigeria Tax Act 2025, with rent relief and every tax band shown.',
  how: [
    'Start with your gross salary for the year. Pension, housing fund, health insurance and life assurance come off first, then interest on a loan for your own home, then rent relief. What is left is your taxable income.',
    `Rent relief is ${TAX.rentReliefRate}% of the rent you pay in a year, up to ${naira(TAX.rentReliefCap)}. It replaced the old consolidated relief allowance, so tenants should keep their receipts and tenancy agreement.`,
    'Taxable income is then split across bands. The first ₦800,000 is taxed at 0%, the next ₦2.2 million at 15%, the next ₦9 million at 18%, the next ₦13 million at 21%, the next ₦25 million at 23%, and anything above that at 25%.',
  ],
  example: `Someone earning ₦500,000 a month who pays ₦1.2 million rent has a yearly gross of ${naira(p.gross)}. After pension of ${naira(p.pension)} and rent relief of ${naira(p.relief)}, taxable income is ${naira(p.taxable)}. Tax for the year is ${naira(p.tax)}, or ${naira(p.tax / 12)} a month, which leaves ${naira(p.net / 12)} to take home.`,
  faq: [
    ['Does moving into a higher band cut my take-home pay?', `No. Only the money inside the higher band is taxed at the higher rate. The one exception is a small raise that takes you just above the minimum wage of ${naira(TAX.minimumWageMonth)} a month: the exemption ends there, so your pay can dip slightly.`],
    ['Why is my payslip different?', 'Employers split salaries differently, and pension is worked out on basic, housing and transport only. Copy those percentages from your payslip. Loans, union dues and cooperative savings are not included here.'],
    ['Do minimum wage earners pay PAYE?', `No. This calculator charges no tax on a salary at or below the national minimum wage of ${naira(TAX.minimumWageMonth)} a month.`],
  ],
  rates: TAX_INFO,
};
