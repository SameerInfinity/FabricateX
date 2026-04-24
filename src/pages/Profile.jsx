import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { User, Mail, Calendar, Shield, Package } from "lucide-react";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user, getUserOrders } = useAuth();
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("profile");

  useEffect(() => { getUserOrders().then(setOrders); }, []);

  const statusColor = {
    "Order Received": "fx-status-received",
    "Design Review": "fx-status-review",
    "Manufacturing": "fx-status-manufacturing",
    "Quality Check": "fx-status-quality",
    "Shipped": "fx-status-shipped",
    "Delivered": "fx-status-delivered",
  };

  return (
    <>
      <Navbar />
      <main className="fx-section">
        <div className="fx-container">
          <div className="fx-profile-layout">
            {/* Sidebar */}
            <div className="fx-profile-sidebar">
              <div className="fx-profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span className={`fx-role-badge ${user.role === "admin" ? "admin" : "customer"}`}>
                {user.role === "admin" ? "Administrator" : "Customer"}
              </span>
              <div className="fx-profile-nav">
                <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
                  <User size={16} /> Profile
                </button>
                <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>
                  <Package size={16} /> Orders ({orders.length})
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="fx-profile-content">
              {tab === "profile" && (
                <div className="fx-form-card">
                  <h4>Account Information</h4>
                  <div className="fx-info-grid">
                    <div className="fx-info-item">
                      <User size={16} />
                      <div><label>Full Name</label><span>{user.name}</span></div>
                    </div>
                    <div className="fx-info-item">
                      <Mail size={16} />
                      <div><label>Email</label><span>{user.email}</span></div>
                    </div>
                    <div className="fx-info-item">
                      <Shield size={16} />
                      <div><label>Role</label><span className="capitalize">{user.role}</span></div>
                    </div>
                    <div className="fx-info-item">
                      <Calendar size={16} />
                      <div><label>Member Since</label><span>{user.joined}</span></div>
                    </div>
                  </div>
                  <div className="fx-profile-stats">
                    <div className="fx-ps-item">
                      <h3>{orders.length}</h3>
                      <p>Total Orders</p>
                    </div>
                    <div className="fx-ps-item">
                      <h3>₹{orders.reduce((s, o) => s + parseFloat(o.total_cost || o.totalCost || 0), 0).toFixed(0)}</h3>
                      <p>Total Spent</p>
                    </div>
                    <div className="fx-ps-item">
                      <h3>{orders.filter(o => o.status === "Delivered").length}</h3>
                      <p>Delivered</p>
                    </div>
                  </div>
                </div>
              )}

              {tab === "orders" && (
                <div className="fx-form-card">
                  <h4>Order History</h4>
                  {orders.length === 0 ? (
                    <div className="fx-empty-state">
                      <Package size={48} />
                      <p>No orders yet</p>
                      <Link to="/estimator" className="fx-btn fx-btn-primary">Get a Quote</Link>
                    </div>
                  ) : (
                    <div className="fx-orders-list">
                      {orders.map(o => (
                        <div key={o.id} className="fx-order-row">
                          <div className="fx-order-id">{o.id}</div>
                          <div className="fx-order-details">
                            <strong>{o.material} — {o.process}</strong>
                            <span>{o.quantity} pcs · {o.date}</span>
                          </div>
                          <div className="fx-order-cost">₹{parseFloat(o.total_cost || o.totalCost || 0).toFixed(2)}</div>
                          <span className={`fx-status-badge ${statusColor[o.status] || ""}`}>{o.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
