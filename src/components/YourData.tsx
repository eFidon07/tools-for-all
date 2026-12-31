'use client';
import { useState } from 'react';
import { isoDate } from '@/lib/format';
import { makeBackup, removeAllSaved, restoreBackup } from '@/lib/storage';
import { button, primary } from './ui';

export function YourData({ ids }: { ids: string[] }) {
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [sure, setSure] = useState(false);

  const download = () => {
    const url = URL.createObjectURL(new Blob([makeBackup()], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `tools-backup-${isoDate()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Backup downloaded. Keep it somewhere private, because it holds everything you typed.');
  };
  const load = async () => {
    try {
      const found = restoreBackup(await file!.text(), ids);
      setMessage(found === null ? 'That is not a backup file from this site. Nothing was changed.' : `Done. Saved work for ${found} ${found === 1 ? 'tool is' : 'tools are'} back on this device.`);
    } catch {
      setMessage('This browser does not have enough space for that backup. Nothing was changed.');
    }
    setFile(null);
  };

  return (
    <>
      <p role="status" className="font-semibold">{message}</p>
      <h2>Back up</h2>
      <p>Download one file with everything saved by the tools in this browser. Use it to move to another phone or computer.</p>
      <button type="button" className={primary} onClick={download}>Download a backup</button>
      <h2>Restore</h2>
      <p>Choose a backup file. It replaces everything saved in this browser now.</p>
      <label className="block text-sm font-semibold">
        Backup file
        <input key={String(file === null)} type="file" accept=".json,application/json" onChange={(e) => { setFile(e.target.files?.[0] ?? null); setMessage(''); }} className="mt-1.5 block w-full max-w-full text-sm font-normal text-soft file:mr-3 file:min-h-11 file:rounded-lg file:border file:border-solid file:border-line file:bg-page file:px-4 file:font-semibold file:text-ink" />
      </label>
      {file && <button type="button" className={`${button} mt-3`} onClick={load}>Replace what is saved with this backup</button>}
      <h2>Delete</h2>
      <p>On a shared computer, delete your work when you finish. There is no copy anywhere else, so this cannot be undone.</p>
      {sure ? (
        <div className="flex flex-wrap gap-2.5">
          <button type="button" className={button} onClick={() => { removeAllSaved(); setSure(false); setMessage('Done. Everything saved by these tools in this browser is gone.'); }}>Yes, delete it all</button>
          <button type="button" className={button} onClick={() => setSure(false)}>Keep it</button>
        </div>
      ) : (
        <button type="button" className={button} onClick={() => { setSure(true); setMessage(''); }}>Delete everything saved on this device</button>
      )}
    </>
  );
}
