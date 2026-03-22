import type { FinanceEntry } from "../../types";
import { formatCurrency } from "../../utils/format";

type EntryListProps = {
  entries: FinanceEntry[];
  onDelete: (entryId: string) => void;
};

export function EntryList({ entries, onDelete }: EntryListProps) {
  if (entries.length === 0) {
    return (
      <div className="entry-list">
        <div className="empty-state">
          <strong>Записей пока нет</strong>
          <p>После входа через Google добавь первую зарплату или расход.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="entry-list">
      {entries.map((entry) => (
        <article className="entry-card" key={entry.id}>
          <div>
            <span
              className={
                entry.type === "income" ? "entry-badge income" : "entry-badge expense"
              }
            >
              {entry.type === "income" ? "Доход" : entry.category}
            </span>
            <strong>{entry.note || entry.category}</strong>
            <p>{new Date(entry.date).toLocaleDateString("ru-RU")}</p>
          </div>
          <div className="entry-actions">
            <strong className={entry.type === "income" ? "money-income" : "money-expense"}>
              {entry.type === "income" ? "+" : "-"}
              {formatCurrency(entry.amount)}
            </strong>
            <button onClick={() => onDelete(entry.id)} type="button">
              Удалить
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
