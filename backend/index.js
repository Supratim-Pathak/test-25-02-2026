import express from "express";
import pool from "./db.js";
import initDB from "./initDB.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// PRODUCT ROUTE
app.get("/products", async (req, res) => {
  try {
    const [products] = await pool.query(
      "SELECT id, name, stock, price, created_at FROM products"
    );
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// ORDER ROUTE
app.post("/orders", async (req, res) => {
  const { customer_email, items } = req.body;

  if (!customer_email || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // Lock selected products
    const productIds = items.map(item => item.product_id);

    const [products] = await connection.query(
      `SELECT id, stock, price 
       FROM products 
       WHERE id IN (?) 
       FOR UPDATE`,
      [productIds]
    );

    // Convert products array into map
    const productMap = {};
    products.forEach(p => {
      productMap[p.id] = p;
    });

    // Check stock availability
    let insufficient = false;

    for (const item of items) {
      const product = productMap[item.product_id];

      if (!product || item.qty > product.stock) {
        insufficient = true;
        break;
      }
    }

    // Create order first
    const [orderResult] = await connection.query(
      "INSERT INTO orders (customer_email, status) VALUES (?, ?)",
      [customer_email, insufficient ? "REJECTED" : "PLACED"]
    );

    const orderId = orderResult.insertId;

    // If insufficient → rollback stock changes but keep REJECTED order
    if (insufficient) {
      await connection.commit();
      return res.status(409).json({
        message: "Order rejected due to insufficient stock",
        order_id: orderId
      });
    }

    // Insert order_items + reduce stock
    for (const item of items) {
      const product = productMap[item.product_id];

      await connection.query(
        `INSERT INTO order_items 
         (order_id, product_id, qty, unit_price)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.qty, product.price]
      );

      await connection.query(
        `UPDATE products 
         SET stock = stock - ? 
         WHERE id = ?`,
        [item.qty, item.product_id]
      );
    }

    await connection.commit();

    res.json({
      message: "Order placed successfully",
      order_id: orderId
    });

  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: "Order failed" });
  } finally {
    connection.release();
  }
});

// REPORT
app.get("/reports/orders", async (req, res) => {
  try {
    const { from, to } = req.query;

    if (!from || !to) {
      return res.status(400).json({
        error: "Query params 'from' and 'to' are required (YYYY-MM-DD)"
      });
    }

    const [rows] = await pool.query(
      `
      SELECT 
          o.id AS order_id,
          o.customer_email,
          o.status,
          SUM(oi.qty * oi.unit_price) AS total_amount,
          SUM(oi.qty) AS item_count,
          o.created_at
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      WHERE DATE(o.created_at) BETWEEN ? AND ?
      GROUP BY o.id
      ORDER BY o.created_at DESC
      `,
      [from, to]
    );

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch order report" });
  }
});

app.listen(3000, async () => {
  await initDB();
  console.log("Server is running on http://localhost:3000");
});