import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateQuotePDF(order) {
  const doc = new jsPDF();
  const primary = [13, 110, 253];
  const dark = [17, 24, 39];
  const muted = [107, 114, 128];
  const pageW = doc.internal.pageSize.getWidth();

  // ── Header bar ──────────────────────────────────────────────────────────
  doc.setFillColor(...primary);
  doc.rect(0, 0, pageW, 32, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("FabricateX", 14, 14);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("Precision Manufacturing Platform", 14, 21);
  doc.text("contact@fabricatex.com  |  +91 98765 43210", 14, 27);

  // Doc type badge
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageW - 52, 8, 38, 16, 3, 3, "F");
  doc.setTextColor(...primary);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("QUOTATION", pageW - 33, 18, { align: "center" });

  // ── Quote meta ──────────────────────────────────────────────────────────
  doc.setTextColor(...dark);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Quotation Details", 14, 44);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...muted);

  const meta = [
    ["Quote / Order ID", order.id || "DRAFT"],
    ["Date", order.date || new Date().toLocaleDateString("en-IN")],
    ["Design File", order.file_name || order.fileName || "N/A"],
    ["Delivery Estimate", `${order.delivery_days || order.deliveryDays || "—"}–${(order.delivery_days || order.deliveryDays || 5) + 2} business days`],
  ];

  let y = 50;
  meta.forEach(([label, value]) => {
    doc.setTextColor(...muted);
    doc.text(label + ":", 14, y);
    doc.setTextColor(...dark);
    doc.setFont("helvetica", "bold");
    doc.text(String(value), 65, y);
    doc.setFont("helvetica", "normal");
    y += 7;
  });

  // ── Configuration table ─────────────────────────────────────────────────
  doc.setTextColor(...dark);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Part Configuration", 14, y + 6);

  autoTable(doc, {
    startY: y + 10,
    head: [["Parameter", "Value"]],
    body: [
      ["Material", order.material || "—"],
      ["Manufacturing Process", order.process || "—"],
      ["Surface Finish", order.finish || "—"],
      ["Part Size", order.size || "—"],
      ["Complexity", order.complexity || "—"],
      ["Quantity", `${order.quantity || 1} pcs`],
    ],
    headStyles: { fillColor: primary, textColor: 255, fontStyle: "bold", fontSize: 9 },
    bodyStyles: { fontSize: 9, textColor: dark },
    alternateRowStyles: { fillColor: [249, 250, 251] },
    columnStyles: { 0: { fontStyle: "bold", cellWidth: 70 } },
    margin: { left: 14, right: 14 },
  });

  // ── Cost breakdown table ─────────────────────────────────────────────────
  const afterConfig = doc.lastAutoTable.finalY + 8;
  doc.setTextColor(...dark);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Cost Breakdown (INR)", 14, afterConfig);

  const fmt = (v) => `Rs. ${parseFloat(v || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

  autoTable(doc, {
    startY: afterConfig + 4,
    head: [["Cost Component", "Amount (INR)"]],
    body: [
      ["Material Cost", fmt(order.material_cost || order.materialCost)],
      ["Manufacturing / Process Cost", fmt(order.process_cost || order.processCost)],
      ["Labour Cost", fmt(order.labor_cost || order.laborCost)],
      ["Surface Finishing Cost", fmt(order.finish_cost || order.finishCost)],
    ],
    foot: [["TOTAL ESTIMATE", fmt(order.total_cost || order.totalCost)]],
    headStyles: { fillColor: primary, textColor: 255, fontStyle: "bold", fontSize: 9 },
    bodyStyles: { fontSize: 9, textColor: dark },
    footStyles: { fillColor: dark, textColor: 255, fontStyle: "bold", fontSize: 10 },
    alternateRowStyles: { fillColor: [249, 250, 251] },
    columnStyles: { 1: { halign: "right" } },
    margin: { left: 14, right: 14 },
  });

  // ── GST note ────────────────────────────────────────────────────────────
  const afterCost = doc.lastAutoTable.finalY + 6;
  doc.setFillColor(255, 243, 205);
  doc.roundedRect(14, afterCost, pageW - 28, 12, 2, 2, "F");
  doc.setTextColor(133, 100, 4);
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("* GST (18%) will be applicable on the final invoice as per Government of India regulations.", 18, afterCost + 8);

  // ── Terms ────────────────────────────────────────────────────────────────
  const termsY = afterCost + 20;
  doc.setTextColor(...dark);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Terms & Conditions", 14, termsY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  const terms = [
    "1. This quotation is valid for 30 days from the date of issue.",
    "2. 50% advance payment required before production begins.",
    "3. Delivery timeline starts after design approval and payment confirmation.",
    "4. FabricateX reserves the right to revise pricing if design changes are requested.",
  ];
  terms.forEach((t, i) => doc.text(t, 14, termsY + 6 + i * 5));

  // ── Footer ───────────────────────────────────────────────────────────────
  const pageH = doc.internal.pageSize.getHeight();
  doc.setFillColor(...primary);
  doc.rect(0, pageH - 14, pageW, 14, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("FabricateX  |  contact@fabricatex.com  |  +91 98765 43210  |  www.fabricatex.com", pageW / 2, pageH - 5, { align: "center" });

  doc.save(`FabricateX_Quote_${order.id || "DRAFT"}.pdf`);
}

export function generateInvoicePDF(order) {
  const doc = new jsPDF();
  const primary = [13, 110, 253];
  const green = [25, 135, 84];
  const dark = [17, 24, 39];
  const muted = [107, 114, 128];
  const pageW = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(...green);
  doc.rect(0, 0, pageW, 32, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("FabricateX", 14, 14);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("GSTIN: 27AABCF1234A1Z5  |  contact@fabricatex.com", 14, 21);
  doc.text("123 Industrial Avenue, Mumbai, Maharashtra - 400001", 14, 27);

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageW - 48, 8, 34, 16, 3, 3, "F");
  doc.setTextColor(...green);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("INVOICE", pageW - 31, 18, { align: "center" });

  // Invoice meta
  doc.setTextColor(...dark);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Details", 14, 44);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");

  const meta = [
    ["Invoice No.", `INV-${order.id}`],
    ["Order ID", order.id || "—"],
    ["Invoice Date", new Date().toLocaleDateString("en-IN")],
    ["Due Date", new Date(Date.now() + 7 * 86400000).toLocaleDateString("en-IN")],
    ["Design File", order.file_name || order.fileName || "N/A"],
  ];

  let y = 50;
  meta.forEach(([label, value]) => {
    doc.setTextColor(...muted);
    doc.text(label + ":", 14, y);
    doc.setTextColor(...dark);
    doc.setFont("helvetica", "bold");
    doc.text(String(value), 65, y);
    doc.setFont("helvetica", "normal");
    y += 7;
  });

  // Items table
  doc.setTextColor(...dark);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Items", 14, y + 6);

  const fmt = (v) => `Rs. ${parseFloat(v || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
  const total = parseFloat(order.total_cost || order.totalCost || 0);
  const gst = total * 0.18;
  const grandTotal = total + gst;

  autoTable(doc, {
    startY: y + 10,
    head: [["#", "Description", "Material", "Process", "Qty", "Amount"]],
    body: [
      ["1", "Material Supply", order.material, "—", `${order.quantity} pcs`, fmt(order.material_cost || order.materialCost)],
      ["2", "Manufacturing", "—", order.process, `${order.quantity} pcs`, fmt(order.process_cost || order.processCost)],
      ["3", "Labour Charges", "—", "—", `${order.quantity} pcs`, fmt(order.labor_cost || order.laborCost)],
      ["4", "Surface Finishing", "—", order.finish, `${order.quantity} pcs`, fmt(order.finish_cost || order.finishCost)],
    ],
    headStyles: { fillColor: green, textColor: 255, fontStyle: "bold", fontSize: 8 },
    bodyStyles: { fontSize: 8, textColor: dark },
    alternateRowStyles: { fillColor: [249, 250, 251] },
    columnStyles: { 5: { halign: "right" } },
    margin: { left: 14, right: 14 },
  });

  const afterItems = doc.lastAutoTable.finalY + 4;

  // Totals
  autoTable(doc, {
    startY: afterItems,
    body: [
      ["", "Subtotal", fmt(total)],
      ["", "GST @ 18%", fmt(gst)],
      ["", "GRAND TOTAL", fmt(grandTotal)],
    ],
    bodyStyles: { fontSize: 9 },
    columnStyles: {
      0: { cellWidth: 100 },
      1: { fontStyle: "bold", halign: "right" },
      2: { halign: "right", cellWidth: 40 },
    },
    didParseCell(data) {
      if (data.row.index === 2) {
        data.cell.styles.fillColor = green;
        data.cell.styles.textColor = 255;
        data.cell.styles.fontStyle = "bold";
        data.cell.styles.fontSize = 10;
      }
    },
    margin: { left: 14, right: 14 },
  });

  // Bank / payment details
  const bankY = doc.lastAutoTable.finalY + 10;
  doc.setTextColor(...dark);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Payment Details", 14, bankY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  ["Bank: HDFC Bank", "Account No: 1234 5678 9012", "IFSC: HDFC0001234", "UPI: fabricatex@hdfcbank"].forEach((line, i) => {
    doc.text(line, 14, bankY + 6 + i * 5);
  });

  // Footer
  const pageH = doc.internal.pageSize.getHeight();
  doc.setFillColor(...green);
  doc.rect(0, pageH - 14, pageW, 14, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("FabricateX  |  GSTIN: 27AABCF1234A1Z5  |  contact@fabricatex.com  |  +91 98765 43210", pageW / 2, pageH - 5, { align: "center" });

  doc.save(`FabricateX_Invoice_${order.id}.pdf`);
}
