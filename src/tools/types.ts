import type { ToolId } from '@/components/ToolRunner';
import type { RateInfo } from '@/lib/rates';

export type GroupId = 'money' | 'work' | 'study';

/** The words on a tool page. */
export interface Content {
  id: ToolId;
  slug: string;
  group: GroupId;
  name: string;
  short: string;
  /** Title and description for search engines and link previews. */
  title: string;
  description: string;
  how: string[];
  example?: string;
  faq: [question: string, answer: string][];
  rates?: RateInfo;
}
