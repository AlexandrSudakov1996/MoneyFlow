import type { EntryFormState, FinanceEntry } from "../types";

const STORAGE_KEY = "moneyflow-local-entries";

export function getLocalEntries() {
  if (typeof window === "undefined") {
    return [] as FinanceEntry[];
  }

  const rawEntries = window.localStorage.getItem(STORAGE_KEY);

  if (!rawEntries) {
    return [] as FinanceEntry[];
  }

  try {
    return JSON.parse(rawEntries) as FinanceEntry[];
  } catch {
    return [] as FinanceEntry[];
  }
}

export function createLocalEntry(entry: EntryFormState) {
  const entries = getLocalEntries();
  const nextEntries: FinanceEntry[] = [
    {
      id: crypto.randomUUID(),
      type: entry.type,
      category: entry.category,
      amount: Number(entry.amount),
      note: entry.note.trim(),
      date: entry.date,
      createdAt: new Date().toISOString()
    },
    ...entries
  ];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
  return nextEntries;
}

export function removeLocalEntry(entryId: string) {
  const nextEntries = getLocalEntries().filter((entry) => entry.id !== entryId);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
  return nextEntries;
}
