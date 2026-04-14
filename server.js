const express = require("express");
const fs = require("fs/promises");
const fsSync = require("fs");
const path = require("path");

const app = express();
const port = process.env.PORT || 3001;
const dataDir = path.join(__dirname, "data");
const menuPath = path.join(dataDir, "menu.json");
const ordersPath = path.join(dataDir, "orders.json");

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.get("/api/menu", async (req, res) => {
  try {
    const text = await fs.readFile(menuPath, "utf8");
    let items = JSON.parse(text);

    if (!Array.isArray(items)) {
      items = [];
    }

    const category = String(req.query.category || "").trim().toLowerCase();
    const q = String(req.query.q || "").trim().toLowerCase();
    const minPrice = Number(req.query.minPrice);
    const maxPrice = Number(req.query.maxPrice);
    const sort = String(req.query.sort || "").trim();

    if (category) {
      items = items.filter((item) => {
        return String(item.category || "").toLowerCase() === category;
      });
    }

    if (q) {
      items = items.filter((item) => {
        const name = String(item.name || "").toLowerCase();
        const desc = String(item.desc || "").toLowerCase();
        return name.includes(q) || desc.includes(q);
      });
    }

    if (!Number.isNaN(minPrice)) {
      items = items.filter((item) => Number(item.price) >= minPrice);
    }

    if (!Number.isNaN(maxPrice)) {
      items = items.filter((item) => Number(item.price) <= maxPrice);
    }

    if (sort === "price_asc") {
      items.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "price_desc") {
      items.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sort === "name_asc") {
      items.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
    }

    res.json({
      items,
      count: items.length,
      filters: {
        category: category || null,
        q: q || null,
        minPrice: Number.isNaN(minPrice) ? null : minPrice,
        maxPrice: Number.isNaN(maxPrice) ? null : maxPrice,
        sort: sort || null,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load menu" });
  }
});

app.post("/api/order", async (req, res) => {
  try {
    const body = req.body || {};
    const c = body.customer || {};
    const name = String(c.name || "").trim();
    const phone = String(c.phone || "").trim();
    const table = String(c.table || "").trim();
    const address = c.address != null ? String(c.address).trim() : "";

    if (!name) return res.status(400).json({ error: "Name is required" });
    if (!phone) return res.status(400).json({ error: "Phone is required" });
    if (!table) return res.status(400).json({ error: "Table number is required" });

    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return res.status(400).json({ error: "At least one item is required" });
    }

    const cleanItems = [];
    let total = 0;
    for (const row of items) {
      let qty = Number(row.qty);
      if (!qty || qty < 1) qty = 1;
      const price = Number(row.price);
      total += price * Number(row.qty || 0);
      cleanItems.push({
        id: String(row.id),
        name: String(row.name),
        price,
        qty,
      });
    }
    if (typeof body.total === "number" && !Number.isNaN(body.total)) {
      total = body.total;
    }

    const customer = { name, phone, table };
    if (address) customer.address = address;

    const order = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: "Preparing",
      customer,
      items: cleanItems,
      total: Math.round(total * 100) / 100,
    };

    let orders = [];
    try {
      const text = await fs.readFile(ordersPath, "utf8");
      orders = JSON.parse(text);
      if (!Array.isArray(orders)) orders = [];
    } catch (e) {
      orders = [];
    }

    orders.push(order);
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), "utf8");

    res.status(201).json({ ok: true, orderId: order.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save order" });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    let orders = [];
    try {
      const text = await fs.readFile(ordersPath, "utf8");
      orders = JSON.parse(text);
    } catch {
      orders = [];
    }
    res.json({ orders: Array.isArray(orders) ? orders : [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load orders" });
  }
});

app.patch("/api/order/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const status = String(req.body?.status || "").trim();
    const allowed = new Set(["Preparing", "Ready", "Served"]);
    if (!allowed.has(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const text = await fs.readFile(ordersPath, "utf8");
    const orders = JSON.parse(text);
    if (!Array.isArray(orders)) {
      return res.status(500).json({ error: "Orders data is invalid" });
    }

    const idx = orders.findIndex((x) => String(x.id) === String(id));
    if (idx === -1) {
      return res.status(404).json({ error: "Order not found" });
    }

    orders[idx].status = status;
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), "utf8");
    res.json({ ok: true, order: orders[idx] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update order" });
  }
});

const distPath = path.join(__dirname, "client", "dist");
if (fsSync.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`API server http://localhost:${port}`);
});
