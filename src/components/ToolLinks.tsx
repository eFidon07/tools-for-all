import { Banknote, FileText, FileUser, GraduationCap, HandCoins, House, Package, ReceiptText, School, Timer, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { Content } from '@/tools/types';

const ICONS: Record<Content['id'], LucideIcon> = {
  paye: Banknote, rent: House, loan: HandCoins, duty: Package, rate: Timer, invoice: ReceiptText, contract: FileText, cgpa: GraduationCap, jamb: School, cv: FileUser,
};

export const ToolLinks = ({ tools }: { tools: Content[] }) => (
  <ul className="-mx-3 grid gap-x-4 gap-y-1 sm:grid-cols-2">
    {tools.map((t) => {
      const Icon = ICONS[t.id];
      return (
        <li key={t.id}>
          <Link href={`/${t.slug}`} className="group flex h-full gap-4 rounded-xl p-3 transition-colors hover:bg-tint">
            <span className="grid size-11 flex-none place-items-center rounded-xl bg-tint text-accent transition-colors group-hover:bg-page"><Icon aria-hidden size={21} strokeWidth={1.75} /></span>
            <span>
              <b className="block font-semibold">{t.name}</b>
              <span className="text-[15px] leading-snug text-soft">{t.short}</span>
            </span>
          </Link>
        </li>
      );
    })}
  </ul>
);
