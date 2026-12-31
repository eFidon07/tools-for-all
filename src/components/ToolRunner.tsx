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
  paye: dynamic(() => import('@/tools/paye/tool').then(run)),
  rent: dynamic(() => import('@/tools/rent/tool').then(run)),
  loan: dynamic(() => import('@/tools/loan/tool').then(run)),
  duty: dynamic(() => import('@/tools/duty/tool').then(run)),
  rate: dynamic(() => import('@/tools/rate/tool').then(run)),
  invoice: dynamic(() => import('@/tools/invoice/tool').then(run)),
  contract: dynamic(() => import('@/tools/contract/tool').then(run)),
  cgpa: dynamic(() => import('@/tools/cgpa/tool').then(run)),
  jamb: dynamic(() => import('@/tools/jamb/tool').then(run)),
  cv: dynamic(() => import('@/tools/cv/tool').then(run)),
};
export type ToolId = keyof typeof TOOLS;

export function ToolRunner({ id }: { id: ToolId }) {
  const Tool = TOOLS[id];
  return <Tool />;
}
