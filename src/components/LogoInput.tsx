'use client';
import { useState } from 'react';
import { button } from './ui';

const MAX = 400;

/** Shrinks a picture on the visitor's device, so it is small enough to be saved there. */
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    // Some SVG files have no size of their own.
    const w = img.naturalWidth || MAX;
    const h = img.naturalHeight || MAX;
    const scale = Math.min(1, MAX / Math.max(w, h));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

interface Props {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
}
export function LogoInput({ id, label, hint, value, onChange }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="col-span-full">
      <label htmlFor={id} className="block text-sm leading-snug font-semibold">{label}</label>
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- a picture held in the page, not a file to optimise */}
        {value && <img src={value} alt="Your logo" className="max-h-14 max-w-32 rounded border border-line bg-white p-1" />}
        <input
          id={id}
          type="file"
          accept="image/*"
          aria-describedby={failed ? `${id}-error` : undefined}
          className="max-w-full text-sm text-soft file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-lg file:border file:border-solid file:border-line file:bg-page file:px-4 file:font-semibold file:text-ink"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              const small = await shrink(file);
              setFailed(false);
              onChange(small);
            } catch {
              setFailed(true);
            }
          }}
        />
        {value && <button type="button" className={button} onClick={() => { onChange(''); (document.getElementById(id) as HTMLInputElement).value = ''; }}>Remove logo</button>}
      </div>
      {failed && <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-danger">That file could not be opened as a picture. Try a PNG or JPG.</p>}
      {hint && <p className="mt-1 text-sm text-soft">{hint}</p>}
    </div>
  );
}
