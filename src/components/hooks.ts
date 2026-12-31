import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const never = () => () => {};
/** False while the page is plain HTML, true once it runs in the browser and saved figures can be read. */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

/** Waits for a pause in typing, so screen readers hear one line and not one per keystroke. */
export function useAnnouncement(text: string) {
  const [said, setSaid] = useState('');
  const first = useRef(text);
  useEffect(() => {
    if (text === first.current) return;
    first.current = '';
    const timer = setTimeout(() => setSaid(text), 900);
    return () => clearTimeout(timer);
  }, [text]);
  return said;
}
