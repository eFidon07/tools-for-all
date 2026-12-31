import type { ToolId } from '@/components/ToolRunner';
import type { RateInfo } from '@/lib/rates';

export type GroupId = 'money' | 'work' | 'study' | 'nigeria';

/** The words on a tool page. */
export interface Content {
  id: ToolId;
  slug: string;
  /** Makes a document, so the page title is not printed. */
  document?: boolean;
  group: GroupId;
  name: string;
  short: string;
  /** Title and description for search engines and link previews. */
  title: string;
  description: string;
  how: string[];
  example?: string;
  faq: [question: string, answer: string][];
  /** Other words people search for, for the homepage search. */
  words?: string;
  rates?: RateInfo;
}
