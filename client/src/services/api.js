// Talks to the Node server. In dev, Vite proxies /api → localhost:3001
const API_BASE = import.meta.env.DEV ? "http://localhost:3001" : "";

export async function fetchMenu(params = {}) {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  if (params.category && params.category !== "all") query.set("category", params.category);
  if (params.sort) query.set("sort", params.sort);

  const url = `${API_BASE}/api/menu${query.toString() ? `?${query.toString()}` : ""}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not load menu");
  return res.json();
}

export async function placeOrder(payload) {
  const res = await fetch(`${API_BASE}/api/order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Order failed");
  return data;
}

export async function fetchOrders() {
  console.log("admin: fetching orders");
  const res = await fetch(`${API_BASE}/api/orders`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Could not load orders");
  return data;
}

export async function updateOrderStatus(id, status) {
  console.log("admin: updating order", id, status);
  const res = await fetch(`${API_BASE}/api/order/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Could not update order");
  return data;
}
