import { useMemo, useState, type FormEvent } from "react";
import { BalanceCard } from "./components/dashboard/BalanceCard";
import { EntriesPanel } from "./components/entries/EntriesPanel";
import { EntryForm } from "./components/entries/EntryForm";
import { AboutSheet } from "./components/layout/AboutSheet";
import { TopBar } from "./components/layout/TopBar";
import { allCategoryTabs, expenseCategories } from "./constants/categories";
import {
  loginWithEmail,
  loginWithGoogle,
  logout,
  registerWithEmail
} from "./firebase/auth";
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
  const [authMessage, setAuthMessage] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const filteredEntries = useMemo(() => {
    if (activeCategory === "Все") {
      return entries;
    }

    return entries.filter((entry) => entry.category === activeCategory);
  }, [activeCategory, entries]);

  async function handleGoogleLogin() {
    setErrorMessage("");
    setAuthMessage("");

    try {
      await loginWithGoogle();
    } catch (error) {
      setAuthMessage("Не удалось войти через Google. Проверь настройки Firebase.");
    }
  }

  async function handleLogout() {
    await logout();
  }

  async function handleEmailRegister(email: string, password: string) {
    if (!email || password.length < 6) {
      setAuthMessage("Укажи email и пароль минимум из 6 символов.");
      return;
    }

    setAuthMessage("");
    setAuthSubmitting(true);

    try {
      await registerWithEmail(email, password);
    } catch (error) {
      setAuthMessage("Не удалось создать аккаунт. Возможно email уже используется.");
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleEmailLogin(email: string, password: string) {
    if (!email || !password) {
      setAuthMessage("Укажи email и пароль.");
      return;
    }

    setAuthMessage("");
    setAuthSubmitting(true);

    try {
      await loginWithEmail(email, password);
    } catch (error) {
      setAuthMessage("Не удалось войти. Проверь email и пароль.");
    } finally {
      setAuthSubmitting(false);
    }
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
            authMessage={authMessage}
            authSubmitting={authSubmitting}
            isLocalMode={isLocalMode}
            user={user}
            onEmailLogin={handleEmailLogin}
            onEmailRegister={handleEmailRegister}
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
