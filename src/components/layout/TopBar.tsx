import type { User } from "firebase/auth";

type TopBarProps = {
  authLoading: boolean;
  isLocalMode: boolean;
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
};

export function TopBar({
  authLoading,
  isLocalMode,
  user,
  onLogin,
  onLogout
}: TopBarProps) {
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
        <button className="google-button" onClick={onLogin} type="button" disabled={authLoading}>
          {authLoading ? "Проверяем вход..." : "Войти через Google"}
        </button>
      )}
    </section>
  );
}
