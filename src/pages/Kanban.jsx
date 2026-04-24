import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { Package, Search, Wrench, Star, Truck, CheckCircle, FileText, Receipt } from "lucide-react";
import { toast } from "react-toastify";
import { generateInvoicePDF } from "../utils/generatePDF";

const COLUMNS = [
  { key: "Order Received",  label: "Order Received",  icon: <Package size={15} />,     color: "#6c757d", bg: "#f8f9fa" },
  { key: "Design Review",   label: "Design Review",   icon: <Search size={15} />,      color: "#0d6efd", bg: "#e8f0fe" },
  { key: "Manufacturing",   label: "Manufacturing",   icon: <Wrench size={15} />,      color: "#fd7e14", bg: "#fff3e0" },
  { key: "Quality Check",   label: "Quality Check",   icon: <Star size={15} />,        color: "#6f42c1", bg: "#f3e8ff" },
  { key: "Shipped",         label: "Shipped",         icon: <Truck size={15} />,       color: "#20c997", bg: "#e6fff8" },
  { key: "Delivered",       label: "Delivered",       icon: <CheckCircle size={15} />, color: "#198754", bg: "#d1fae5" },
];

export default function Kanban() {
  const { getAllOrders, updateOrderStatus } = useAuth();
  const [orders, setOrders] = useState([]);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => { getAllOrders().then(setOrders); }, []);

  const filtered = orders.filter(o =>
    !search ||
    o.id?.toLowerCase().includes(search.toLowerCase()) ||
    o.material?.toLowerCase().includes(search.toLowerCase()) ||
    o.process?.toLowerCase().includes(search.toLowerCase())
  );

  const getCol = (key) => filtered.filter(o => o.status === key);

  const handleDragStart = (e, order) => {
    setDragging(order);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = async (e, colKey) => {
    e.preventDefault();
    if (!dragging || dragging.status === colKey) { setDragging(null); setDragOver(null); return; }
    await updateOrderStatus(dragging.id, colKey);
    setOrders(prev => prev.map(o => o.id === dragging.id ? { ...o, status: colKey } : o));
    toast.success(`${dragging.id} moved to "${colKey}"`);
    setDragging(null);
    setDragOver(null);
  };

  return (
    <>
      <Navbar />
      <main className="fx-section">
        <div className="fx-container">
          <div className="fx-kanban-header">
            <div>
              <h2>Job Status Board</h2>
              <p>Drag orders between columns to update their status</p>
            </div>
            <input
              className="fx-kanban-search"
              placeholder="Search by order ID, material, process..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="fx-kanban-board">
            {COLUMNS.map(col => {
              const colOrders = getCol(col.key);
              return (
                <div
                  key={col.key}
                  className={`fx-kanban-col${dragOver === col.key ? " drag-over" : ""}`}
                  onDragOver={e => { e.preventDefault(); setDragOver(col.key); }}
                  onDragLeave={() => setDragOver(null)}
                  onDrop={e => handleDrop(e, col.key)}
                >
                  <div className="fx-kanban-col-header" style={{ borderTopColor: col.color }}>
                    <div className="fx-kanban-col-title" style={{ color: col.color }}>
                      {col.icon} {col.label}
                    </div>
                    <span className="fx-kanban-count" style={{ background: col.color }}>{colOrders.length}</span>
                  </div>

                  <div className="fx-kanban-cards">
                    {colOrders.length === 0 && (
                      <div className="fx-kanban-empty">Drop orders here</div>
                    )}
                    {colOrders.map(order => (
                      <KanbanCard
                        key={order.id}
                        order={order}
                        col={col}
                        onDragStart={handleDragStart}
                        isDragging={dragging?.id === order.id}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function KanbanCard({ order, col, onDragStart, isDragging }) {
  const total = parseFloat(order.total_cost || order.totalCost || 0);

  return (
    <div
      className={`fx-kanban-card${isDragging ? " dragging" : ""}`}
      draggable
      onDragStart={e => onDragStart(e, order)}
    >
      <div className="fx-kc-top">
        <span className="fx-kc-id">{order.id}</span>
        <span className="fx-kc-date">{order.date}</span>
      </div>
      <div className="fx-kc-material">{order.material}</div>
      <div className="fx-kc-process">{order.process}</div>
      <div className="fx-kc-footer">
        <span className="fx-kc-qty">{order.quantity} pcs</span>
        <span className="fx-kc-cost">₹{total.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      </div>
      <div className="fx-kc-actions">
        <button
          className="fx-kc-btn"
          title="Download Invoice PDF"
          onClick={() => generateInvoicePDF(order)}
        >
          <Receipt size={13} /> Invoice
        </button>
      </div>
    </div>
  );
}
