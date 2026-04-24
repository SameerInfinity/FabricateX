import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  LayoutDashboard, Users, Package, DollarSign,
  TrendingUp, Edit2, Check, X, MessageSquare, Kanban as KanbanIcon
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { Link } from "react-router-dom";
import api from "../api/axios";

const STATUSES = ["Order Received", "Design Review", "Manufacturing", "Quality Check", "Shipped", "Delivered"];

const statusColor = {
  "Order Received": "#6c757d", "Design Review": "#0d6efd",
  "Manufacturing": "#fd7e14", "Quality Check": "#6f42c1",
  "Shipped": "#20c997", "Delivered": "#198754",
};

export default function Admin() {
  const { getAdminStats, getAdminUsers, getAllOrders, getMaterials, updateOrderStatus, updateMaterialPrice } = useAuth();
  const [tab, setTab] = useState("dashboard");
  const [editingMat, setEditingMat] = useState(null);
  const [matPrice, setMatPrice] = useState("");
  const [stats, setStats] = useState({ totalOrders: 0, totalUsers: 0, totalRevenue: 0, activeOrders: 0, monthlyRevenue: [] });
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    getAdminStats().then(setStats);
    getAllOrders().then(setOrders);
    getAdminUsers().then(setUsers);
    getMaterials().then(setMaterials);
    api.get("/contact").then(r => setMessages(r.data)).catch(() => {});
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, status);
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const handlePriceSave = async (id) => {
    await updateMaterialPrice(id, matPrice);
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, price_per_kg: parseFloat(matPrice) } : m));
    setEditingMat(null);
  };

  const tabs = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
    { key: "orders", label: "Orders", icon: <Package size={16} /> },
    { key: "users", label: "Users", icon: <Users size={16} /> },
    { key: "materials", label: "Materials", icon: <DollarSign size={16} /> },
    { key: "messages", label: "Messages", icon: <MessageSquare size={16} /> },
  ];

  const externalLinks = [
    { to: "/kanban", label: "Job Kanban Board", icon: <KanbanIcon size={16} /> },
  ];

  const chartData = stats.monthlyRevenue?.length > 0
    ? stats.monthlyRevenue.map(r => ({ month: r.month, revenue: parseFloat(r.revenue) }))
    : [
        { month: "Jan", revenue: 42000 }, { month: "Feb", revenue: 58000 },
        { month: "Mar", revenue: 51000 }, { month: "Apr", revenue: 73000 },
        { month: "May", revenue: 65000 }, { month: "Jun", revenue: 89000 },
      ];

  return (
    <>
      <Navbar />
      <main className="fx-section">
        <div className="fx-container">
          <div className="fx-admin-layout">
            <div className="fx-admin-sidebar">
              <h4>Admin Panel</h4>
              {tabs.map(t => (
                <button key={t.key} className={`fx-admin-nav-btn${tab === t.key ? " active" : ""}`} onClick={() => setTab(t.key)}>
                  {t.icon} {t.label}
                </button>
              ))}
              <div className="fx-admin-sidebar-divider" />
              {externalLinks.map(l => (
                <Link key={l.to} to={l.to} className="fx-admin-nav-btn">
                  {l.icon} {l.label}
                </Link>
              ))}
            </div>

            <div className="fx-admin-content">
              {tab === "dashboard" && (
                <>
                  <h3>Dashboard Overview</h3>
                  <div className="fx-admin-stats">
                    <div className="fx-admin-stat-card">
                      <TrendingUp size={24} />
                      <div><h3>₹{stats.totalRevenue.toFixed(0)}</h3><p>Total Revenue</p></div>
                    </div>
                    <div className="fx-admin-stat-card">
                      <Package size={24} />
                      <div><h3>{stats.totalOrders}</h3><p>Total Orders</p></div>
                    </div>
                    <div className="fx-admin-stat-card">
                      <Users size={24} />
                      <div><h3>{stats.totalUsers}</h3><p>Registered Users</p></div>
                    </div>
                    <div className="fx-admin-stat-card">
                      <DollarSign size={24} />
                      <div><h3>{stats.activeOrders}</h3><p>Active Orders</p></div>
                    </div>
                  </div>

                  <div className="fx-chart-card">
                    <h4>Monthly Revenue (₹)</h4>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                        <Tooltip formatter={(v) => [`₹${v.toLocaleString()}`, "Revenue"]} />
                        <Bar dataKey="revenue" fill="#0d6efd" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <h4 className="mt-4">Recent Orders</h4>
                  <div className="fx-admin-table-wrap">
                    <table className="fx-admin-table">
                      <thead>
                        <tr><th>Order ID</th><th>Material</th><th>Process</th><th>Qty</th><th>Cost</th><th>Status</th></tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map(o => (
                          <tr key={o.id}>
                            <td>{o.id}</td>
                            <td>{o.material}</td>
                            <td>{o.process}</td>
                            <td>{o.quantity}</td>
                            <td>₹{parseFloat(o.total_cost || o.totalCost || 0).toFixed(2)}</td>
                            <td><span className="fx-status-dot" style={{ background: statusColor[o.status] }} />{o.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {tab === "orders" && (
                <>
                  <h3>Manage Orders</h3>
                  <div className="fx-admin-table-wrap">
                    <table className="fx-admin-table">
                      <thead>
                        <tr><th>ID</th><th>Date</th><th>Material</th><th>Process</th><th>Qty</th><th>Cost</th><th>Status</th><th>Update</th></tr>
                      </thead>
                      <tbody>
                        {orders.map(o => (
                          <tr key={o.id}>
                            <td>{o.id}</td>
                            <td>{o.date}</td>
                            <td>{o.material}</td>
                            <td>{o.process}</td>
                            <td>{o.quantity}</td>
                            <td>₹{parseFloat(o.total_cost || o.totalCost || 0).toFixed(2)}</td>
                            <td>
                              <span className="fx-status-dot" style={{ background: statusColor[o.status] }} />
                              {o.status}
                            </td>
                            <td>
                              <select value={o.status} onChange={e => handleStatusChange(o.id, e.target.value)} className="fx-admin-select">
                                {STATUSES.map(s => <option key={s}>{s}</option>)}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {tab === "users" && (
                <>
                  <h3>Manage Users</h3>
                  <div className="fx-admin-table-wrap">
                    <table className="fx-admin-table">
                      <thead>
                        <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Orders</th></tr>
                      </thead>
                      <tbody>
                        {users.map(u => (
                          <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td><span className={`fx-role-badge ${u.role}`}>{u.role}</span></td>
                            <td>{u.joined}</td>
                            <td>{u.order_count || 0}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {tab === "materials" && (
                <>
                  <h3>Material Pricing</h3>
                  <div className="fx-admin-table-wrap">
                    <table className="fx-admin-table">
                      <thead>
                        <tr><th>Material</th><th>Price/kg (₹)</th><th>Density</th><th>Tensile</th><th>Hardness</th><th>Edit</th></tr>
                      </thead>
                      <tbody>
                        {materials.map(m => (
                          <tr key={m.id}>
                            <td>{m.name}</td>
                            <td>
                              {editingMat === m.id ? (
                                <input type="number" step="0.1" value={matPrice}
                                  onChange={e => setMatPrice(e.target.value)} className="fx-admin-input" />
                              ) : `₹${m.price_per_kg ?? m.pricePerKg}`}
                            </td>
                            <td>{m.density} g/cm³</td>
                            <td>{m.tensile}</td>
                            <td>{m.hardness}</td>
                            <td>
                              {editingMat === m.id ? (
                                <div className="fx-admin-actions">
                                  <button className="fx-icon-btn success" onClick={() => handlePriceSave(m.id)}><Check size={14} /></button>
                                  <button className="fx-icon-btn danger" onClick={() => setEditingMat(null)}><X size={14} /></button>
                                </div>
                              ) : (
                                <button className="fx-icon-btn" onClick={() => { setEditingMat(m.id); setMatPrice(m.price_per_kg ?? m.pricePerKg); }}>
                                  <Edit2 size={14} />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {tab === "messages" && (
                <>
                  <h3>Contact Messages</h3>
                  {messages.length === 0 ? (
                    <div className="fx-empty-state">
                      <MessageSquare size={48} />
                      <p>No messages yet</p>
                    </div>
                  ) : (
                    <div className="fx-messages-list">
                      {messages.map(m => (
                        <div key={m.id} className="fx-message-card">
                          <div className="fx-msg-header">
                            <div>
                              <strong>{m.name}</strong>
                              <a href={`mailto:${m.email}`} className="fx-msg-email">{m.email}</a>
                              {m.phone && <span className="fx-msg-phone">{m.phone}</span>}
                            </div>
                            <div className="fx-msg-meta">
                              {m.subject && <span className="fx-msg-subject">{m.subject}</span>}
                              <span className="fx-msg-date">{new Date(m.created_at).toLocaleString()}</span>
                            </div>
                          </div>
                          <p className="fx-msg-body">{m.message}</p>
                          <a href={`mailto:${m.email}?subject=Re: ${m.subject || "Your inquiry"}`} className="fx-btn fx-btn-outline" style={{ fontSize: "0.8rem", padding: "0.35rem 0.85rem" }}>
                            Reply via Email
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
