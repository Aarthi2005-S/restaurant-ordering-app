import { useEffect, useState } from "react";
import { fetchOrders, updateOrderStatus } from "../services/api.js";
import { formatRupee } from "../utils/format.js";

const STATUS = ["Preparing", "Ready", "Served"];

export function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function loadOrders() {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrders(Array.isArray(data.orders) ? data.orders.slice().reverse() : []);
      setErr("");
    } catch (e) {
      setErr(e.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
    const timer = setInterval(() => {
      loadOrders();
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  async function setStatus(id, status) {
    try {
      await updateOrderStatus(id, status);
      await loadOrders();
    } catch (e) {
      setErr(e.message || "Status update failed");
    }
  }

  return (
    <div className="admin-page page-pad-wide">
      <div className="admin-head">
        <h1>Kitchen Dashboard</h1>
        <button onClick={loadOrders}>Refresh</button>
      </div>
      {loading && <p>Loading orders...</p>}
      {err && <p className="admin-error">{err}</p>}
      <div className="admin-list">
        {orders.map((o) => (
          <article key={o.id} className="admin-card">
            <div className="admin-card-top">
              <strong>{String(o.id).slice(0, 8)}</strong>
              <span>{o.status || "Preparing"}</span>
            </div>
            <p>Table: {o.customer?.table || "-"}</p>
            <ul>
              {(o.items || []).map((it) => (
                <li key={`${o.id}-${it.id}`}>
                  {it.name} x {it.qty}
                </li>
              ))}
            </ul>
            <p className="admin-total">{formatRupee(o.total)}</p>
            <div className="admin-actions">
              {STATUS.map((s) => (
                <button key={s} onClick={() => setStatus(o.id, s)} className={o.status === s ? "is-active" : ""}>
                  {s}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
