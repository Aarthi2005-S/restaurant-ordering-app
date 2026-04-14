export function MenuToolbar({ searchText, onSearchChange, sortBy, onSortChange }) {
  return (
    <div className="menu-toolbar">
      <div className="menu-toolbar__search">
        <input
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search shawarma, mandhi, juice..."
          aria-label="Search menu"
        />
      </div>

      <div className="menu-toolbar__sort">
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort menu">
          <option value="">Sort by</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A to Z</option>
        </select>
      </div>
    </div>
  );
}
