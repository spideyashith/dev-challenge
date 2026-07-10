import { Entry } from './types';

const STORAGE_KEY = 'obsession-tracker-entries';

export function getEntries(): Entry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return data.entries || [];
  } catch {
    return [];
  }
}

export function saveEntry(entry: Entry): void {
  const entries = getEntries();
  entries.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ entries }));
}

export function deleteEntry(id: string): void {
  const entries = getEntries().filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ entries }));
}

export function clearEntries(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasEntries(): boolean {
  return getEntries().length > 0;
}
