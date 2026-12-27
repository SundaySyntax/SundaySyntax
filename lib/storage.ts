import { useSyncExternalStore } from 'react';

const EVENT = 'sunday-syntax-storage';
// Keeps the UI working when the browser blocks localStorage.
const memory = new Map<string, string>();

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function readStored(key: string, fallback: string) {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return memory.get(key) ?? fallback; }
}

export function writeStored(key: string, value: string) {
  try { localStorage.setItem(key, value); }
  catch { memory.set(key, value); }
  window.dispatchEvent(new Event(EVENT));
}

/** Returns the fallback on the server and during hydration, then the stored value. */
export function useStored(key: string, fallback: string) {
  return useSyncExternalStore(subscribe, () => readStored(key, fallback), () => fallback);
}
