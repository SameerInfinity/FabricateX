const express = require("express");
const pool = require("../db");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const router = express.Router();

// Dashboard stats
router.get("/stats", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [totalOrders, totalUsers, revenue, activeOrders, monthlyRevenue] = await Promise.all([
      pool.query("SELECT COUNT(*) FROM orders"),
      pool.query("SELECT COUNT(*) FROM users"),
      pool.query("SELECT COALESCE(SUM(total_cost),0) as total FROM orders"),
      pool.query("SELECT COUNT(*) FROM orders WHERE status NOT IN ('Delivered','Shipped')"),
      pool.query(`
        SELECT TO_CHAR(date,'Mon') as month, COALESCE(SUM(total_cost),0) as revenue
        FROM orders
        WHERE date >= NOW() - INTERVAL '6 months'
        GROUP BY TO_CHAR(date,'Mon'), DATE_TRUNC('month', date)
        ORDER BY DATE_TRUNC('month', date)
      `),
    ]);
    res.json({
      totalOrders: parseInt(totalOrders.rows[0].count),
      totalUsers: parseInt(totalUsers.rows[0].count),
      totalRevenue: parseFloat(revenue.rows[0].total),
      activeOrders: parseInt(activeOrders.rows[0].count),
      monthlyRevenue: monthlyRevenue.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// All users
router.get("/users", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, u.role, u.joined,
        COUNT(o.id) as order_count
       FROM users u LEFT JOIN orders o ON u.id = o.user_id
       GROUP BY u.id ORDER BY u.id`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
