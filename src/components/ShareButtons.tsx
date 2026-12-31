'use client';
import { useState } from 'react';
import type { FormState } from '@/lib/fields';
import { shareHash } from '@/lib/share';
import { button } from './ui';

export function ShareButtons({ state, cur, headline, disabled }: { state: FormState; cur: string; headline: string; disabled: boolean }) {
  const [copied, setCopied] = useState('Copy link');
  const link = () => location.origin + location.pathname + shareHash(state, cur);
  const title = () => document.querySelector('h1')?.textContent ?? document.title;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link());
      setCopied('Link copied');
    } catch {
      setCopied('Could not copy');
    }
    setTimeout(() => setCopied('Copy link'), 2000);
  };
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${title()}: ${headline}\n${link()}`)}`, '_blank', 'noopener');
  const other = () => navigator.share({ title: title(), text: headline, url: link() }).catch(() => {});
  return (
    <>
      <button type="button" className={button} disabled={disabled} onClick={whatsapp}>WhatsApp</button>
      <button type="button" className={button} disabled={disabled} onClick={copy}>{copied}</button>
      {typeof navigator !== 'undefined' && 'share' in navigator && <button type="button" className={button} disabled={disabled} onClick={other}>Share</button>}
    </>
  );
}
