type CategoryTabsProps = {
  activeCategory: string;
  categories: string[];
  onSelect: (category: string) => void;
};

export function CategoryTabs({
  activeCategory,
  categories,
  onSelect
}: CategoryTabsProps) {
  return (
    <div className="category-tabs">
      {categories.map((category) => (
        <button
          key={category}
          className={activeCategory === category ? "is-active" : ""}
          onClick={() => onSelect(category)}
          type="button"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
