import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

// ── Fallback localStorage data (used when backend is offline) ──────────────
const FALLBACK_USERS = [
  { id: 1, name: "Admin User", email: "admin@fabricatex.com", password: "admin123", role: "admin", joined: "2024-01-01" },
  { id: 2, name: "Demo Customer", email: "customer@example.com", password: "customer123", role: "customer", joined: "2024-06-01" },
];
const FALLBACK_MATERIALS = [
  { id: 1, name: "Stainless Steel", price_per_kg: 8.5, density: 7.9, tensile: "515 MPa", hardness: "HRB 80" },
  { id: 2, name: "Aluminum", price_per_kg: 3.2, density: 2.7, tensile: "310 MPa", hardness: "HB 95" },
  { id: 3, name: "Mild Steel", price_per_kg: 1.8, density: 7.85, tensile: "400 MPa", hardness: "HB 120" },
  { id: 4, name: "Brass", price_per_kg: 6.5, density: 8.5, tensile: "340 MPa", hardness: "HB 100" },
  { id: 5, name: "Plastic (ABS)", price_per_kg: 2.1, density: 1.05, tensile: "40 MPa", hardness: "HRR 105" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem("fx_user");
    return s ? JSON.parse(s) : null;
  });
  const [backendOnline, setBackendOnline] = useState(false);

  // Fallback state (localStorage-based)
  const [localUsers, setLocalUsers] = useState(() => {
    const s = localStorage.getItem("fx_users");
    return s ? JSON.parse(s) : FALLBACK_USERS;
  });
  const [localOrders, setLocalOrders] = useState(() => {
    const s = localStorage.getItem("fx_orders");
    return s ? JSON.parse(s) : [
      { id: "FX-001", userId: 1, material: "Stainless Steel", process: "CNC Machining", quantity: 5, total_cost: 4250, status: "Shipped", date: "2025-03-10", file_name: "bracket_v2.step", delivery_days: 7, finish: "Anodizing", size: "Medium (50–200mm)", complexity: "Moderate", material_cost: 1200, process_cost: 2000, labor_cost: 800, finish_cost: 250 },
      { id: "FX-002", userId: 1, material: "Aluminum", process: "Laser Cutting", quantity: 20, total_cost: 1800, status: "Manufacturing", date: "2025-03-28", file_name: "panel_cut.dxf", delivery_days: 5, finish: "As Machined", size: "Small (< 50mm)", complexity: "Simple", material_cost: 400, process_cost: 900, labor_cost: 400, finish_cost: 100 },
    ];
  });
  const [localMaterials, setLocalMaterials] = useState(() => {
    const s = localStorage.getItem("fx_materials");
    return s ? JSON.parse(s) : FALLBACK_MATERIALS;
  });

  useEffect(() => { localStorage.setItem("fx_users", JSON.stringify(localUsers)); }, [localUsers]);
  useEffect(() => { localStorage.setItem("fx_orders", JSON.stringify(localOrders)); }, [localOrders]);
  useEffect(() => { localStorage.setItem("fx_materials", JSON.stringify(localMaterials)); }, [localMaterials]);
  useEffect(() => {
    if (user) localStorage.setItem("fx_user", JSON.stringify(user));
    else localStorage.removeItem("fx_user");
  }, [user]);

  // Check backend health on mount
  useEffect(() => {
    api.get("/health").then(() => setBackendOnline(true)).catch(() => setBackendOnline(false));
  }, []);

  // ── AUTH ──────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    if (backendOnline) {
      try {
        const { data } = await api.post("/auth/login", { email, password });
        localStorage.setItem("fx_token", data.token);
        setUser(data.user);
        return { success: true };
      } catch (err) {
        return { success: false, error: err.response?.data?.error || "Login failed" };
      }
    }
    // Fallback
    const found = localUsers.find(u => u.email === email && u.password === password);
    if (found) { const { password: _, ...safe } = found; setUser(safe); return { success: true }; }
    return { success: false, error: "Invalid email or password" };
  };

  const register = async (name, email, password) => {
    if (backendOnline) {
      try {
        const { data } = await api.post("/auth/register", { name, email, password });
        localStorage.setItem("fx_token", data.token);
        setUser(data.user);
        return { success: true };
      } catch (err) {
        return { success: false, error: err.response?.data?.error || "Registration failed" };
      }
    }
    // Fallback
    if (localUsers.find(u => u.email === email)) return { success: false, error: "Email already registered" };
    const newUser = { id: Date.now(), name, email, password, role: "customer", joined: new Date().toISOString().split("T")[0] };
    setLocalUsers(prev => [...prev, newUser]);
    const { password: _, ...safe } = newUser;
    setUser(safe);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("fx_token");
  };

  // ── ORDERS ────────────────────────────────────────────────────────────────
  const placeOrder = async (orderData) => {
    if (backendOnline) {
      try {
        const { data } = await api.post("/orders", orderData);
        return data;
      } catch (err) {
        console.error("Order API error:", err.message);
      }
    }
    // Fallback
    const newOrder = {
      ...orderData,
      id: `FX-${String(localOrders.length + 1).padStart(3, "0")}`,
      userId: user?.id,
      user_id: user?.id,
      date: new Date().toISOString().split("T")[0],
      status: "Order Received",
      total_cost: orderData.totalCost,
      material_cost: orderData.materialCost,
      process_cost: orderData.processCost,
      labor_cost: orderData.laborCost,
      finish_cost: orderData.finishCost,
      delivery_days: orderData.deliveryDays,
      file_name: orderData.fileName,
    };
    setLocalOrders(prev => [...prev, newOrder]);
    return newOrder;
  };

  const getUserOrders = async () => {
    if (backendOnline) {
      try {
        const { data } = await api.get("/orders/my");
        return data;
      } catch { /* fall through */ }
    }
    return localOrders.filter(o => o.userId === user?.id || o.user_id === user?.id);
  };

  const getAllOrders = async () => {
    if (backendOnline) {
      try {
        const { data } = await api.get("/orders/all");
        return data;
      } catch { /* fall through */ }
    }
    return localOrders;
  };

  const updateOrderStatus = async (orderId, status) => {
    if (backendOnline) {
      try {
        await api.patch(`/orders/${orderId}/status`, { status });
      } catch { /* fall through */ }
    }
    setLocalOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // ── MATERIALS ─────────────────────────────────────────────────────────────
  const getMaterials = async () => {
    if (backendOnline) {
      try {
        const { data } = await api.get("/materials");
        return data;
      } catch { /* fall through */ }
    }
    return localMaterials;
  };

  const updateMaterialPrice = async (id, price) => {
    if (backendOnline) {
      try {
        await api.patch(`/materials/${id}`, { price_per_kg: parseFloat(price) });
      } catch { /* fall through */ }
    }
    setLocalMaterials(prev => prev.map(m => m.id === id ? { ...m, price_per_kg: parseFloat(price), pricePerKg: parseFloat(price) } : m));
  };

  // ── ADMIN STATS ───────────────────────────────────────────────────────────
  const getAdminStats = async () => {
    if (backendOnline) {
      try {
        const { data } = await api.get("/admin/stats");
        return data;
      } catch { /* fall through */ }
    }
    const totalRevenue = localOrders.reduce((s, o) => s + parseFloat(o.total_cost || o.totalCost || 0), 0);
    return {
      totalOrders: localOrders.length,
      totalUsers: localUsers.length,
      totalRevenue,
      activeOrders: localOrders.filter(o => !["Delivered", "Shipped"].includes(o.status)).length,
      monthlyRevenue: [],
    };
  };

  const getAdminUsers = async () => {
    if (backendOnline) {
      try {
        const { data } = await api.get("/admin/users");
        return data;
      } catch { /* fall through */ }
    }
    return localUsers.map(u => ({
      ...u,
      order_count: localOrders.filter(o => o.userId === u.id || o.user_id === u.id).length,
    }));
  };

  return (
    <AuthContext.Provider value={{
      user, backendOnline,
      login, register, logout,
      placeOrder, getUserOrders, getAllOrders, updateOrderStatus,
      getMaterials, updateMaterialPrice,
      getAdminStats, getAdminUsers,
      // legacy sync access for components that need it
      localOrders, localMaterials, localUsers,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
