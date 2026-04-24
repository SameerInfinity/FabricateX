const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOrderConfirmation = async (toEmail, userName, order) => {
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:24px;border-radius:12px;">
      <div style="background:#0d6efd;padding:20px 24px;border-radius:8px 8px 0 0;">
        <h1 style="color:#fff;margin:0;font-size:22px;">⚙ FabricateX</h1>
        <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;">Order Confirmation</p>
      </div>
      <div style="background:#fff;padding:24px;border-radius:0 0 8px 8px;border:1px solid #e5e7eb;">
        <p style="color:#374151;">Hi <strong>${userName}</strong>,</p>
        <p style="color:#374151;">Your order has been placed successfully. Here's your quotation summary:</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          <tr style="background:#f3f4f6;"><td style="padding:10px;font-weight:600;color:#374151;">Order ID</td><td style="padding:10px;color:#0d6efd;font-weight:700;">${order.id}</td></tr>
          <tr><td style="padding:10px;color:#6b7280;">Material</td><td style="padding:10px;">${order.material}</td></tr>
          <tr style="background:#f3f4f6;"><td style="padding:10px;color:#6b7280;">Process</td><td style="padding:10px;">${order.process}</td></tr>
          <tr><td style="padding:10px;color:#6b7280;">Quantity</td><td style="padding:10px;">${order.quantity} pcs</td></tr>
          <tr style="background:#f3f4f6;"><td style="padding:10px;color:#6b7280;">Finish</td><td style="padding:10px;">${order.finish}</td></tr>
          <tr><td style="padding:10px;color:#6b7280;">Material Cost</td><td style="padding:10px;">₹${parseFloat(order.material_cost).toFixed(2)}</td></tr>
          <tr style="background:#f3f4f6;"><td style="padding:10px;color:#6b7280;">Process Cost</td><td style="padding:10px;">₹${parseFloat(order.process_cost).toFixed(2)}</td></tr>
          <tr><td style="padding:10px;color:#6b7280;">Labor Cost</td><td style="padding:10px;">₹${parseFloat(order.labor_cost).toFixed(2)}</td></tr>
          <tr style="background:#f3f4f6;"><td style="padding:10px;color:#6b7280;">Finishing Cost</td><td style="padding:10px;">₹${parseFloat(order.finish_cost).toFixed(2)}</td></tr>
          <tr style="background:#0d6efd;"><td style="padding:12px;color:#fff;font-weight:700;font-size:16px;">TOTAL</td><td style="padding:12px;color:#fff;font-weight:700;font-size:18px;">₹${parseFloat(order.total_cost).toFixed(2)}</td></tr>
        </table>
        <p style="color:#374151;">Estimated Delivery: <strong>${order.delivery_days}–${order.delivery_days + 2} business days</strong></p>
        <p style="color:#6b7280;font-size:13px;margin-top:24px;">Questions? Reply to this email or contact us at contact@fabricatex.com</p>
      </div>
    </div>
  `;
  try {
    await transporter.sendMail({
      from: `"FabricateX" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: `Order Confirmed: ${order.id} — FabricateX`,
      html,
    });
    console.log(`Order confirmation sent to ${toEmail}`);
  } catch (err) {
    console.error("Email send failed:", err.message);
  }
};

module.exports = { sendOrderConfirmation };
