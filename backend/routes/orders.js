const express = require("express");
const pool = require("../db");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const { sendOrderConfirmation } = require("../utils/mailer");
const router = express.Router();

// Place order
router.post("/", authMiddleware, async (req, res) => {
  const { material, process, finish, size, complexity, quantity,
    materialCost, processCost, laborCost, finishCost, totalCost, deliveryDays, fileName } = req.body;
  try {
    const countRes = await pool.query("SELECT COUNT(*) FROM orders");
    const count = parseInt(countRes.rows[0].count) + 1;
    const orderId = `FX-${String(count).padStart(3, "0")}`;
    const result = await pool.query(
      `INSERT INTO orders (id, user_id, material, process, finish, size, complexity, quantity,
        material_cost, process_cost, labor_cost, finish_cost, total_cost, delivery_days, file_name)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
      [orderId, req.user.id, material, process, finish, size, complexity, quantity,
        materialCost, processCost, laborCost, finishCost, totalCost, deliveryDays, fileName]
    );
    const order = result.rows[0];
    // Send email notification
    const userRes = await pool.query("SELECT name, email FROM users WHERE id=$1", [req.user.id]);
    if (userRes.rows.length > 0) {
      const { name, email } = userRes.rows[0];
      await sendOrderConfirmation(email, name, order);
    }
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's orders
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM orders WHERE user_id=$1 ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: get all orders
router.get("/all", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.*, u.name as user_name, u.email as user_email
       FROM orders o LEFT JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: update order status
router.patch("/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  const { status } = req.body;
  try {
    const result = await pool.query(
      "UPDATE orders SET status=$1 WHERE id=$2 RETURNING *",
      [status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Order not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
