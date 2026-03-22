import { useMemo, useState, type FormEvent } from "react";
import { BalanceCard } from "./components/dashboard/BalanceCard";
import { EntriesPanel } from "./components/entries/EntriesPanel";
import { EntryForm } from "./components/entries/EntryForm";
import { AboutSheet } from "./components/layout/AboutSheet";
import { TopBar } from "./components/layout/TopBar";
import { allCategoryTabs, expenseCategories } from "./constants/categories";
import { loginWithGoogle, logout } from "./firebase/auth";
import { isFirebaseConfigured } from "./firebase/config";
import { createEntry, removeEntry } from "./firebase/entries";
import { useAuth } from "./hooks/useAuth";
import { useEntries } from "./hooks/useEntries";
import { createLocalEntry, removeLocalEntry } from "./services/localEntries";
import type { EntryFormState } from "./types";

const initialFormState: EntryFormState = {
  type: "expense",
  category: "Продукты",
  amount: "",
  note: "",
  date: new Date().toISOString().slice(0, 10)
};

function App() {
  const { user, authLoading } = useAuth();
  const { entries, setEntries, totals } = useEntries(user);
  const isLocalMode = !isFirebaseConfigured;
  const [activeCategory, setActiveCategory] = useState<string>("Все");
  const [formState, setFormState] = useState<EntryFormState>(initialFormState);
  const [formLoading, setFormLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [aboutOpen, setAboutOpen] = useState(false);

  const filteredEntries = useMemo(() => {
    if (activeCategory === "Все") {
      return entries;
    }

    return entries.filter((entry) => entry.category === activeCategory);
  }, [activeCategory, entries]);

  async function handleGoogleLogin() {
    setErrorMessage("");

    try {
      await loginWithGoogle();
    } catch (error) {
      setErrorMessage("Не удалось войти через Google. Проверь настройки Firebase.");
    }
  }

  async function handleLogout() {
    await logout();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user && !isLocalMode) {
      setErrorMessage("Сначала войдите через Google.");
      return;
    }

    if (!formState.amount || Number(formState.amount) <= 0) {
      setErrorMessage("Укажи корректную сумму.");
      return;
    }

    setErrorMessage("");
    setFormLoading(true);

    try {
      if (isLocalMode) {
        setEntries(createLocalEntry(formState));
      } else if (user) {
        await createEntry(user.uid, formState);
      }

      setFormState({
        ...initialFormState,
        type: formState.type,
        category: formState.type === "income" ? "Другое" : "Продукты"
      });
    } catch (error) {
      setErrorMessage("Не удалось сохранить запись. Проверь Firebase правила и конфиг.");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(entryId: string) {
    if (!user && !isLocalMode) {
      return;
    }

    try {
      if (isLocalMode) {
        setEntries(removeLocalEntry(entryId));
      } else if (user) {
        await removeEntry(user.uid, entryId);
      }
    } catch (error) {
      setErrorMessage("Не удалось удалить запись.");
    }
  }

  return (
    <div className="app-shell">
      <div className="backdrop backdrop-left" />
      <div className="backdrop backdrop-right" />

      <main className="app">
        <section className="single-screen-layout">
          <EntryForm
            errorMessage={errorMessage}
            formLoading={formLoading}
            formState={formState}
            isAuthenticated={Boolean(user) || isLocalMode}
            categories={expenseCategories}
            onChange={setFormState}
            onSubmit={handleSubmit}
          />

          <EntriesPanel
            activeCategory={activeCategory}
            categories={allCategoryTabs}
            entries={filteredEntries}
            onCategorySelect={setActiveCategory}
            onDelete={handleDelete}
          />

          <BalanceCard
            income={totals.income}
            expense={totals.expense}
            balance={totals.balance}
            monthExpense={totals.monthExpense}
          />

          <TopBar
            authLoading={authLoading}
            isLocalMode={isLocalMode}
            user={user}
            onLogin={handleGoogleLogin}
            onLogout={handleLogout}
          />
        </section>

        <AboutSheet
          isLocalMode={isLocalMode}
          isOpen={aboutOpen}
          onToggle={() => setAboutOpen((current) => !current)}
        />
      </main>
    </div>
  );
}

export default App;
