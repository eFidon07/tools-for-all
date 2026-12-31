'use client';
import { useEffect } from 'react';

/** Turns on offline use. scripts/postbuild.mjs writes sw.js, so it only exists in the finished site. */
export function Offline() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
