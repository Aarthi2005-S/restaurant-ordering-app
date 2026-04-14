import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // simple helper
  function loadCart() {
    try {
      const raw = localStorage.getItem("street_arabiya_cart");
      const parsed = JSON.parse(raw || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  const [lines, setLines] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItem = useCallback((item) => {
    const id = String(item.id);
    setLines((prev) => {
      const row = prev[id];
      if (row) {
        return { ...prev, [id]: { ...row, qty: row.qty + 1 } };
      }
      return {
        ...prev,
        [id]: {
          id,
          name: item.name,
          price: Number(item.price),
          qty: 1,
        },
      };
    });
  }, []);

  const increment = useCallback((id) => {
    const key = String(id);
    setLines((prev) => {
      const row = prev[key];
      if (!row) return prev;
      return { ...prev, [key]: { ...row, qty: row.qty + 1 } };
    });
  }, []);

  const decrement = useCallback((id) => {
    const key = String(id);
    setLines((prev) => {
      const row = prev[key];
      if (!row) return prev;
      const nextQty = row.qty - 1;
      if (nextQty < 1) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: { ...row, qty: nextQty } };
    });
  }, []);

  const clearCart = useCallback(() => setLines({}), []);
  const removeItem = useCallback((id) => {
    const key = String(id);
    setLines((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("street_arabiya_cart", JSON.stringify(lines));
    } catch {
      // quick fix
    }
  }, [lines]);

  const orderPayload = useMemo(() => {
    const items = Object.values(lines);
    const total = items.reduce((sum, line) => sum + line.price * line.qty, 0);
    return { items, total: Math.round(total * 100) / 100 };
  }, [lines]);

  const itemCount = useMemo(
    () => Object.values(lines).reduce((n, line) => n + line.qty, 0),
    [lines]
  );

  const value = useMemo(
    () => ({
      lines,
      addItem,
      increment,
      decrement,
      clearCart,
      removeItem,
      itemCount,
      isEmpty: itemCount === 0,
      orderPayload,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
    }),
    [lines, addItem, increment, decrement, clearCart, removeItem, itemCount, orderPayload, isCartOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
