import { useEffect, useMemo, useState } from "react";
import type { User } from "firebase/auth";
import { subscribeToEntries } from "../firebase/entries";
import { isFirebaseConfigured } from "../firebase/config";
import { getLocalEntries } from "../services/localEntries";
import type { FinanceEntry } from "../types";

export function useEntries(user: User | null) {
  const [entries, setEntries] = useState<FinanceEntry[]>([]);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setEntries(getLocalEntries());

      const syncEntries = () => setEntries(getLocalEntries());
      window.addEventListener("storage", syncEntries);

      return () => window.removeEventListener("storage", syncEntries);
    }

    if (!user) {
      setEntries([]);
      return;
    }

    return subscribeToEntries(user.uid, setEntries);
  }, [user]);

  const totals = useMemo(() => {
    const income = entries
      .filter((entry) => entry.type === "income")
      .reduce((sum, entry) => sum + entry.amount, 0);

    const expense = entries
      .filter((entry) => entry.type === "expense")
      .reduce((sum, entry) => sum + entry.amount, 0);

    const monthKey = new Date().toISOString().slice(0, 7);
    const monthExpense = entries
      .filter((entry) => entry.type === "expense" && entry.date.startsWith(monthKey))
      .reduce((sum, entry) => sum + entry.amount, 0);

    return {
      income,
      expense,
      balance: income - expense,
      monthExpense
    };
  }, [entries]);

  return { entries, setEntries, totals };
}
