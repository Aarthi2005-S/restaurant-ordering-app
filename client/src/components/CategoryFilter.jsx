const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "mandhi", label: "Mandhi" },
  { id: "shawarma", label: "Shawarma" },
  { id: "bbq", label: "BBQ" },
  { id: "juice", label: "Beverages" },
  { id: "dessert", label: "Desserts" },
];

export function CategoryFilter({ activeId, onChange }) {
  return (
    <div className="cats">
      <p className="cats__label">Categories</p>
      <div className="cats__row">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={"cats__btn" + (c.id === activeId ? " cats__btn--on" : "")}
            onClick={() => onChange(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
