type AboutSheetProps = {
  isLocalMode: boolean;
  isOpen: boolean;
  onToggle: () => void;
};

export function AboutSheet({ isLocalMode, isOpen, onToggle }: AboutSheetProps) {
  return (
    <>
      <button className="about-toggle" onClick={onToggle} type="button">
        {isOpen ? "Скрыть информацию" : "О приложении"}
      </button>

      {isOpen ? (
        <section className="about-sheet">
          <h2>О приложении</h2>
          <p>
            Это мобильный трекер доходов и расходов. Всё сделано так, чтобы можно
            было быстро добавить сумму одной рукой прямо с телефона.
          </p>
          <p>
            Сейчас режим: {isLocalMode ? "локальное сохранение в браузере" : "облачная синхронизация через Firebase"}.
          </p>
          <p>
            Сайт можно сохранить на главный экран телефона как веб-приложение через
            меню браузера.
          </p>
        </section>
      ) : null}
    </>
  );
}
