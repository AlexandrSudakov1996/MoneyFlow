import { CategoryTabs } from "./CategoryTabs";
import { EntryList } from "./EntryList";
import type { FinanceEntry } from "../../types";

type EntriesPanelProps = {
  activeCategory: string;
  categories: string[];
  entries: FinanceEntry[];
  onCategorySelect: (category: string) => void;
  onDelete: (entryId: string) => void;
};

export function EntriesPanel({
  activeCategory,
  categories,
  entries,
  onCategorySelect,
  onDelete
}: EntriesPanelProps) {
  return (
    <article className="panel">
      <div className="panel-head">
        <h2>История операций</h2>
        <p>Фильтруй список по категории и быстро удаляй лишнее.</p>
      </div>

      <CategoryTabs
        activeCategory={activeCategory}
        categories={categories}
        onSelect={onCategorySelect}
      />

      <EntryList entries={entries} onDelete={onDelete} />
    </article>
  );
}
