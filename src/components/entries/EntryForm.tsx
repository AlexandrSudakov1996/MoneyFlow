import type { FormEvent } from "react";
import { incomeCategories } from "../../constants/categories";
import type { Category, EntryFormState } from "../../types";

type EntryFormProps = {
  errorMessage: string;
  formLoading: boolean;
  formState: EntryFormState;
  isAuthenticated: boolean;
  categories: Category[];
  onChange: (nextValue: EntryFormState) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function EntryForm({
  errorMessage,
  formLoading,
  formState,
  isAuthenticated,
  categories,
  onChange,
  onSubmit
}: EntryFormProps) {
  const selectableCategories =
    formState.type === "income" ? incomeCategories : categories;
  const quickAmounts = formState.type === "income" ? ["1000", "5000", "10000"] : ["50", "100", "250"];

  return (
    <article className="panel entry-panel">
      <div className="panel-head">
        <h2>Быстрый ввод</h2>
        <p>Сначала сумма и категория. Остальное можно заполнить ниже при необходимости.</p>
      </div>

      <form className="entry-form" onSubmit={onSubmit}>
        <div className="segmented-control">
          <button
            className={formState.type === "expense" ? "is-active" : ""}
            type="button"
            onClick={() =>
              onChange({
                ...formState,
                type: "expense",
                category: "Продукты"
              })
            }
          >
            Расход
          </button>
          <button
            className={formState.type === "income" ? "is-active" : ""}
            type="button"
            onClick={() =>
              onChange({
                ...formState,
                type: "income",
                category: "Другое"
              })
            }
          >
            Доход
          </button>
        </div>

        <label>
          <span>Сумма</span>
          <input
            className="amount-input"
            inputMode="decimal"
            placeholder={formState.type === "income" ? "Например 5000" : "Например 120"}
            value={formState.amount}
            onChange={(event) =>
              onChange({
                ...formState,
                amount: event.target.value
              })
            }
          />
        </label>

        <div className="quick-amounts">
          {quickAmounts.map((amount) => (
            <button
              key={amount}
              className={formState.amount === amount ? "is-active" : ""}
              type="button"
              onClick={() =>
                onChange({
                  ...formState,
                  amount
                })
              }
            >
              {amount}
            </button>
          ))}
        </div>

        <div className="category-picker">
          <span>Категория</span>
          <div className="category-grid">
            {selectableCategories.map((category) => (
              <button
                key={category}
                className={formState.category === category ? "is-active" : ""}
                type="button"
                onClick={() =>
                  onChange({
                    ...formState,
                    category: category as Category
                  })
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <details className="entry-details">
          <summary>Дополнительно</summary>

          <label>
            <span>Дата</span>
            <input
              type="date"
              value={formState.date}
              onChange={(event) =>
                onChange({
                  ...formState,
                  date: event.target.value
                })
              }
            />
          </label>

          <label>
            <span>Комментарий</span>
            <textarea
              rows={3}
              placeholder="Например: зарплата, аптека, ТО машины"
              value={formState.note}
              onChange={(event) =>
                onChange({
                  ...formState,
                  note: event.target.value
                })
              }
            />
          </label>
        </details>

        {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

        <button className="primary-button submit-button" disabled={formLoading || !isAuthenticated} type="submit">
          {formLoading ? "Сохраняем..." : "Добавить запись"}
        </button>
      </form>
    </article>
  );
}
