'use client';
import { useState } from 'react';
import { removeAllSaved } from '@/lib/storage';
import { button } from './ui';

export function ClearSaved() {
  const [step, setStep] = useState<'idle' | 'sure' | 'done'>('idle');
  if (step === 'done') return <p role="status" className="font-semibold">Done. Everything saved by these tools on this device is gone.</p>;
  if (step === 'idle') return <button type="button" className={button} onClick={() => setStep('sure')}>Delete everything saved on this device</button>;
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <p className="font-semibold">This also deletes saved invoices, contracts and CVs.</p>
      <button type="button" className={button} onClick={() => { removeAllSaved(); setStep('done'); }}>Yes, delete it all</button>
      <button type="button" className={button} onClick={() => setStep('idle')}>Keep it</button>
    </div>
  );
}
