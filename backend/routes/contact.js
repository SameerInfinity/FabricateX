const express = require("express");
const pool = require("../db");
const nodemailer = require("nodemailer");
require("dotenv").config();
const router = express.Router();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

// POST /api/contact — save message + email admin
router.post("/", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ error: "Name, email and message are required" });

  try {
    // Save to DB
    const result = await pool.query(
      "INSERT INTO contact_messages (name, email, phone, subject, message) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [name, email, phone || null, subject || null, message]
    );
    const saved = result.rows[0];

    // Email admin notification
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#0d6efd;padding:20px 24px;border-radius:8px 8px 0 0;">
          <h2 style="color:#fff;margin:0;">⚙ FabricateX — New Contact Message</h2>
        </div>
        <div style="background:#fff;padding:24px;border:1px solid #e5e7eb;border-radius:0 0 8px 8px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr style="background:#f3f4f6;"><td style="padding:10px;font-weight:600;">From</td><td style="padding:10px;">${name}</td></tr>
            <tr><td style="padding:10px;font-weight:600;">Email</td><td style="padding:10px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr style="background:#f3f4f6;"><td style="padding:10px;font-weight:600;">Phone</td><td style="padding:10px;">${phone || "—"}</td></tr>
            <tr><td style="padding:10px;font-weight:600;">Subject</td><td style="padding:10px;">${subject || "—"}</td></tr>
            <tr style="background:#f3f4f6;"><td style="padding:10px;font-weight:600;">Received</td><td style="padding:10px;">${new Date().toLocaleString()}</td></tr>
          </table>
          <div style="margin-top:16px;padding:16px;background:#f9fafb;border-radius:8px;border-left:4px solid #0d6efd;">
            <strong>Message:</strong>
            <p style="margin:8px 0 0;color:#374151;">${message}</p>
          </div>
          <p style="margin-top:16px;font-size:13px;color:#6b7280;">Reply directly to <a href="mailto:${email}">${email}</a></p>
        </div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `"FabricateX Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: `[FabricateX] New message: ${subject || "General Inquiry"} from ${name}`,
        html,
      });
    } catch (mailErr) {
      console.error("Admin email failed:", mailErr.message);
      // Don't fail the request if email fails — message is already saved in DB
    }

    res.status(201).json({ success: true, id: saved.id, message: "Message received. We'll get back to you within 24 hours." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/contact — admin view all messages
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contact_messages ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
