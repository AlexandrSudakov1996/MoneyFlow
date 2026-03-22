import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./config";
import type { EntryFormState, FinanceEntry } from "../types";

export function subscribeToEntries(
  userId: string,
  callback: (entries: FinanceEntry[]) => void
) {
  if (!db) {
    return () => undefined;
  }

  const entriesQuery = query(
    collection(db, "users", userId, "entries"),
    orderBy("date", "desc")
  );

  return onSnapshot(entriesQuery, (snapshot) => {
    const entries = snapshot.docs.map((entryDoc) => {
      const data = entryDoc.data();
      return {
        id: entryDoc.id,
        type: data.type,
        category: data.category,
        amount: Number(data.amount),
        note: data.note ?? "",
        date: data.date,
        createdAt: data.createdAt?.toDate?.()?.toISOString()
      } as FinanceEntry;
    });

    callback(entries);
  });
}

export async function createEntry(userId: string, entry: EntryFormState) {
  if (!db) {
    throw new Error("Firebase не настроен");
  }

  await addDoc(collection(db, "users", userId, "entries"), {
    type: entry.type,
    category: entry.category,
    amount: Number(entry.amount),
    note: entry.note.trim(),
    date: entry.date,
    createdAt: serverTimestamp()
  });
}

export async function removeEntry(userId: string, entryId: string) {
  if (!db) {
    throw new Error("Firebase не настроен");
  }

  await deleteDoc(doc(db, "users", userId, "entries", entryId));
}
