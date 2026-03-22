import type { User } from "firebase/auth";
import { useState, type FormEvent } from "react";

type TopBarProps = {
  authLoading: boolean;
  authMessage: string;
  authSubmitting: boolean;
  isLocalMode: boolean;
  user: User | null;
  onEmailLogin: (email: string, password: string) => Promise<void>;
  onEmailRegister: (email: string, password: string) => Promise<void>;
  onLogin: () => void;
  onLogout: () => void;
};

export function TopBar({
  authLoading,
  authMessage,
  authSubmitting,
  isLocalMode,
  user,
  onEmailLogin,
  onEmailRegister,
  onLogin,
  onLogout
}: TopBarProps) {
  const [mode, setMode] = useState<"login" | "register">("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (mode === "register") {
      await onEmailRegister(email, password);
      return;
    }

    await onEmailLogin(email, password);
  }

  return (
    <section className="topbar-card">
      <div className="brand-block">
        <span className="eyebrow">MoneyFlow</span>
        <h1>Мои деньги</h1>
        <p>{isLocalMode ? "Локальный режим" : "Синхронизация через Firebase"}</p>
      </div>

      {user ? (
        <div className="session-card">
          {user.photoURL ? (
            <img className="avatar" src={user.photoURL} alt={user.displayName ?? "User"} />
          ) : (
            <div className="avatar avatar-fallback">
              {(user.displayName ?? "U").slice(0, 1)}
            </div>
          )}
          <div className="session-copy">
            <strong>{user.displayName}</strong>
            <p>{user.email}</p>
          </div>
          <button className="ghost-button" onClick={onLogout} type="button">
            Выйти
          </button>
        </div>
      ) : isLocalMode ? (
        <div className="session-card">
          <div className="avatar avatar-fallback">L</div>
          <div className="session-copy">
            <strong>Без регистрации</strong>
            <p>Записи хранятся только в этом браузере.</p>
          </div>
        </div>
      ) : (
        <div className="auth-card">
          <div className="auth-switch">
            <button
              className={mode === "register" ? "is-active" : ""}
              onClick={() => setMode("register")}
              type="button"
            >
              Регистрация
            </button>
            <button
              className={mode === "login" ? "is-active" : ""}
              onClick={() => setMode("login")}
              type="button"
            >
              Вход
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <input
              autoComplete="email"
              inputMode="email"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              placeholder="Пароль"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {authMessage ? <p className="auth-message">{authMessage}</p> : null}
            <button className="primary-button" disabled={authLoading || authSubmitting} type="submit">
              {authSubmitting
                ? "Подождите..."
                : mode === "register"
                  ? "Создать аккаунт"
                  : "Войти"}
            </button>
          </form>

          <button className="google-button" onClick={onLogin} type="button" disabled={authLoading || authSubmitting}>
            {authLoading ? "Проверяем вход..." : "Войти через Google"}
          </button>
        </div>
      )}
    </section>
  );
}
