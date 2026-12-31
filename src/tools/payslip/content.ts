import type { Content } from '../types';

export const content: Content = {
  id: 'payslip', slug: 'payslip-generator', group: 'work', document: true,
  name: 'Payslip maker',
  short: 'Clear payslips for a small team, in any currency.',
  title: 'Free Payslip Generator for Small Businesses',
  description: 'Make a clear payslip with pay, deductions and net pay in any currency, then print it or save it as a PDF for your staff.',
  words: 'salary slip wage employee payroll staff paystub',
  how: [
    'List what the employee earned and what was taken off, and the net pay is worked out for you. Use the figures from your payroll, because this tool does not work out tax.',
    'Next month, choose “New payslip”. The names and lines carry over, so you only change the dates and amounts.',
  ],
  faq: [
    ['What must a payslip show?', 'Most countries expect the gross pay, each deduction, the net pay and the dates it covers. Some also ask for hours worked or a tax number. Check the rules where you employ people.'],
    ['Can I use this as proof of my own income?', 'Only if your employer issued it. Making a payslip for a job or pay you did not have is fraud.'],
  ],
};
