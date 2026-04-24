import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Package, CheckCircle, Truck, Wrench, Search, Star, Clock, FileText, Receipt } from "lucide-react";
import { generateQuotePDF, generateInvoicePDF } from "../utils/generatePDF";

const STAGES = [
  { key: "Order Received", icon: <Package size={16} />, label: "Order Received" },
  { key: "Design Review", icon: <Search size={16} />, label: "Design Review" },
  { key: "Manufacturing", icon: <Wrench size={16} />, label: "Manufacturing" },
  { key: "Quality Check", icon: <Star size={16} />, label: "Quality Check" },
  { key: "Shipped", icon: <Truck size={16} />, label: "Shipped" },
  { key: "Delivered", icon: <CheckCircle size={16} />, label: "Delivered" },
];

const stageIndex = (status) => STAGES.findIndex(s => s.key === status);

const statusColor = {
  "Order Received": "#6c757d",
  "Design Review": "#0d6efd",
  "Manufacturing": "#fd7e14",
  "Quality Check": "#6f42c1",
  "Shipped": "#20c997",
  "Delivered": "#198754",
};

export default function Orders() {
  const { getUserOrders } = useAuth();
  const [orders, setOrders] = React.useState([]);
  React.useEffect(() => { getUserOrders().then(setOrders); }, []);

  return (
    <>
      <Navbar />
      <main className="fx-section">
        <div className="fx-container">
          <div className="fx-page-title">
            <h2>My Orders</h2>
            <Link to="/estimator" className="fx-btn fx-btn-primary">New Order</Link>
          </div>

          {orders.length === 0 ? (
            <div className="fx-empty-state large">
              <Package size={64} />
              <h3>No orders yet</h3>
              <p>Upload a design and place your first order.</p>
              <Link to="/estimator" className="fx-btn fx-btn-primary">Get a Quote</Link>
            </div>
          ) : (
            <div className="fx-orders-detail-list">
              {orders.map(o => {
                const idx = stageIndex(o.status);
                return (
                  <div key={o.id} className="fx-order-detail-card">
                    <div className="fx-odc-header">
                      <div>
                        <h5>{o.id}</h5>
                        <span className="fx-odc-date">{o.date} · {o.fileName}</span>
                      </div>
                      <div className="fx-odc-right">
                        <strong className="fx-odc-cost">₹{parseFloat(o.total_cost || o.totalCost || 0).toFixed(2)}</strong>
                        <span className="fx-status-dot" style={{ background: statusColor[o.status] }} />
                        <span style={{ color: statusColor[o.status], fontWeight: 600 }}>{o.status}</span>
                      </div>
                    </div>

                    <div className="fx-odc-specs">
                      <span><strong>Material:</strong> {o.material}</span>
                      <span><strong>Process:</strong> {o.process}</span>
                      <span><strong>Qty:</strong> {o.quantity} pcs</span>
                      <span><Clock size={13} /> {o.delivery_days || o.deliveryDays}–{(o.delivery_days || o.deliveryDays || 5) + 2} days</span>
                    </div>

                    {/* Progress tracker */}
                    <div className="fx-tracker">
                      {STAGES.map((stage, i) => (
                        <div key={i} className={`fx-tracker-step${i <= idx ? " done" : ""}${i === idx ? " active" : ""}`}>
                          <div className="fx-tracker-icon">{stage.icon}</div>
                          <span>{stage.label}</span>
                          {i < STAGES.length - 1 && <div className={`fx-tracker-line${i < idx ? " done" : ""}`} />}
                        </div>
                      ))}
                    </div>

                    {/* PDF Actions */}
                    <div className="fx-odc-pdf-actions">
                      <button className="fx-btn fx-btn-outline" onClick={() => generateQuotePDF(o)}>
                        <FileText size={14} /> Download Quote
                      </button>
                      {["Shipped", "Delivered"].includes(o.status) && (
                        <button className="fx-btn fx-btn-primary" onClick={() => generateInvoicePDF(o)}>
                          <Receipt size={14} /> Download Invoice
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
