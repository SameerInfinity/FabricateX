const express = require("express");
const pool = require("../db");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const router = express.Router();

// Get all materials (public)
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM materials ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: update material price
router.patch("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  const { price_per_kg } = req.body;
  try {
    const result = await pool.query(
      "UPDATE materials SET price_per_kg=$1, updated_at=NOW() WHERE id=$2 RETURNING *",
      [price_per_kg, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Material not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
