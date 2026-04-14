import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fetchMenu } from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";
import { CategoryFilter } from "../components/CategoryFilter.jsx";
import { MenuToolbar } from "../components/MenuToolbar.jsx";
import { MenuCard } from "../components/MenuCard.jsx";
import { getStoredTable } from "../components/TableQrCapture.jsx";

export function Menu() {
  const { addItem } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [tableNo, setTableNo] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    setTableNo(getStoredTable());
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchText.trim()) return;
      setLoading(true);
    }, 120);
    return () => clearTimeout(timer);
  }, [category, sortBy, searchText]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const data = await fetchMenu({
          q: searchText.trim(),
          category,
          sort: sortBy,
        });
        if (!cancelled) {
          setItems(Array.isArray(data.items) ? data.items : []);
          setError("");
        }
      } catch {
        if (!cancelled) setError("Could not load menu. Start the API server (npm run server).");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300); // simple debounce

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [category, searchText, sortBy]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 1600);
    return () => clearTimeout(timer);
  }, [toast]);

  const hasItems = useMemo(() => items.length > 0, [items]);

  const handleAdd = (item) => {
    addItem(item);
    setToast(`${item.name} added to cart`);
  };

  return (
    <div className="menu-page page-pad-wide">
      <section className="menu-hero">
        <p className="menu-hero__eyebrow">Street Arabiya</p>
        <h1 className="menu-page__title">Authentic Arabic Food, Fast Table Ordering</h1>
        <p className="menu-page__sub">Scan, pick, add and place your order in seconds.</p>
        {!!tableNo && <p className="menu-page__table">Table No: {tableNo}</p>}
      </section>

      <CategoryFilter activeId={category} onChange={setCategory} />
      <MenuToolbar
        searchText={searchText}
        onSearchChange={setSearchText}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && (
        <div className="menu-page__loading">
          <span className="spinner" />
          <p>Loading menu...</p>
        </div>
      )}
      {error && <p className="menu-page__msg menu-page__msg--err">{error}</p>}

      {!loading && !error && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${sortBy}-${searchText}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            className="menu-page__grid"
          >
            {items.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} onAdd={handleAdd} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {!loading && !error && !hasItems && (
        <p className="menu-page__empty">No items found. Try another category or search keyword.</p>
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
