import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { placeOrder } from "../services/api.js";
import { formatRupee } from "../utils/format.js";
import { getStoredTable } from "./TableQrCapture.jsx";

export function CartDrawer() {
  const navigate = useNavigate();
  const { lines, increment, decrement, removeItem, orderPayload, isCartOpen, closeCart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [table, setTable] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  const items = Object.values(lines);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("table");
    const finalTable = (fromUrl || getStoredTable() || "").trim();
    setTable(finalTable);
  }, []);

  async function submitOrder(e) {
    e.preventDefault();
    setErr("");
    if (!name.trim() || !phone.trim() || !table.trim()) {
      setErr("Please fill name, phone, and table number.");
      return;
    }
    if (!items.length) {
      setErr("Cart is empty.");
      return;
    }
    setSubmitting(true);
    try {
      const out = await placeOrder({
        customer: { name: name.trim(), phone: phone.trim(), table: table.trim() },
        items,
        total: orderPayload.total,
      });
      clearCart();
      closeCart();
      navigate(`/success?id=${out.orderId}`);
    } catch (e2) {
      setErr(e2.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
          >
            <div className="drawer-head">
              <h3>Your Cart</h3>
              <button type="button" onClick={closeCart}>Close</button>
            </div>
            <div className="drawer-list">
              {items.length === 0 && <p className="drawer-empty">No items yet.</p>}
              {items.map((row) => (
                <div className="drawer-row" key={row.id}>
                  <div>
                    <strong>{row.name}</strong>
                    <p>{formatRupee(row.price * row.qty)}</p>
                  </div>
                  <div className="drawer-qty">
                    <button type="button" onClick={() => decrement(row.id)}>-</button>
                    <span>{row.qty}</span>
                    <button type="button" onClick={() => increment(row.id)}>+</button>
                    <button type="button" className="drawer-remove" onClick={() => removeItem(row.id)}>
                      x
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <form className="drawer-form" onSubmit={submitOrder}>
              <p className="drawer-table-note">Table No: {table || "-"}</p>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
              <input value={table} onChange={(e) => setTable(e.target.value)} placeholder="Table number" />
              {err && <small>{err}</small>}
              <button disabled={submitting}>{submitting ? "Placing..." : `Place order ${formatRupee(orderPayload.total)}`}</button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
