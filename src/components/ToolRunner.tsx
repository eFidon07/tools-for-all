'use client';
import dynamic from 'next/dynamic';
import type { ToolDef } from '@/lib/tool';
import { Calculator } from './Calculator';
import { DocumentTool } from './DocumentTool';

const run = ({ tool }: { tool: ToolDef }) =>
  function Tool() {
    return tool.kind === 'document' ? <DocumentTool tool={tool} /> : <Calculator tool={tool} />;
  };

// Loaded one by one, so each page only downloads its own tool.
const TOOLS = {
  takehome: dynamic(() => import('@/tools/takehome/tool').then(run)),
  loan: dynamic(() => import('@/tools/loan/tool').then(run)),
  savings: dynamic(() => import('@/tools/savings/tool').then(run)),
  vat: dynamic(() => import('@/tools/vat/tool').then(run)),
  split: dynamic(() => import('@/tools/split/tool').then(run)),
  group: dynamic(() => import('@/tools/group/tool').then(run)),
  rent: dynamic(() => import('@/tools/rent/tool').then(run)),
  rentreceipt: dynamic(() => import('@/tools/rentreceipt/tool').then(run)),
  power: dynamic(() => import('@/tools/power/tool').then(run)),
  rate: dynamic(() => import('@/tools/rate/tool').then(run)),
  selftax: dynamic(() => import('@/tools/selftax/tool').then(run)),
  quote: dynamic(() => import('@/tools/quote/tool').then(run)),
  invoice: dynamic(() => import('@/tools/invoice/tool').then(run)),
  receipt: dynamic(() => import('@/tools/receipt/tool').then(run)),
  contract: dynamic(() => import('@/tools/contract/tool').then(run)),
  payslip: dynamic(() => import('@/tools/payslip/tool').then(run)),
  margin: dynamic(() => import('@/tools/margin/tool').then(run)),
  landed: dynamic(() => import('@/tools/landed/tool').then(run)),
  cgpa: dynamic(() => import('@/tools/cgpa/tool').then(run)),
  target: dynamic(() => import('@/tools/target/tool').then(run)),
  exam: dynamic(() => import('@/tools/exam/tool').then(run)),
  offers: dynamic(() => import('@/tools/offers/tool').then(run)),
  cv: dynamic(() => import('@/tools/cv/tool').then(run)),
  cover: dynamic(() => import('@/tools/cover/tool').then(run)),
  paye: dynamic(() => import('@/tools/paye/tool').then(run)),
  duty: dynamic(() => import('@/tools/duty/tool').then(run)),
  jamb: dynamic(() => import('@/tools/jamb/tool').then(run)),
};
export type ToolId = keyof typeof TOOLS;

export function ToolRunner({ id }: { id: ToolId }) {
  const Tool = TOOLS[id];
  return <Tool />;
}
