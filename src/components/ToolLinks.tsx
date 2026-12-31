import {
  Banknote, BatteryCharging, BriefcaseBusiness, Calculator, FileCheck, FileText, FileUser, Flag, GraduationCap, HandCoins, House, KeyRound, Mail, Package, PenLine, PiggyBank,
  Receipt, ReceiptText, Scale, School, Ship, ShoppingBag, Target, Timer, UsersRound, Utensils, WalletCards, type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { Content } from '@/tools/types';

const ICONS: Record<Content['id'], LucideIcon> = {
  takehome: Banknote, loan: HandCoins, savings: PiggyBank, vat: ShoppingBag, split: Utensils, group: UsersRound, rent: House, rentreceipt: KeyRound, power: BatteryCharging,
  rate: Timer, selftax: Calculator, quote: PenLine, invoice: ReceiptText, receipt: Receipt, contract: FileText, payslip: WalletCards, margin: Scale, landed: Ship,
  cgpa: GraduationCap, target: Target, exam: FileCheck, offers: BriefcaseBusiness, cv: FileUser, cover: Mail,
  paye: Flag, duty: Package, jamb: School,
};

export function ToolLink({ tool: t }: { tool: Content }) {
  const Icon = ICONS[t.id];
  return (
    <Link href={`/${t.slug}`} className="group flex h-full gap-4 rounded-xl p-3 transition-colors hover:bg-tint">
      <span className="grid size-11 flex-none place-items-center rounded-xl bg-tint text-accent transition-colors group-hover:bg-page"><Icon aria-hidden size={21} strokeWidth={1.75} /></span>
      <span>
        <b className="block font-semibold">{t.name}</b>
        <span className="text-[15px] leading-snug text-soft">{t.short}</span>
      </span>
    </Link>
  );
}

export const ToolLinks = ({ tools }: { tools: Content[] }) => (
  <ul className="-mx-3 grid gap-x-4 gap-y-1 sm:grid-cols-2">{tools.map((t) => <li key={t.id}><ToolLink tool={t} /></li>)}</ul>
);
