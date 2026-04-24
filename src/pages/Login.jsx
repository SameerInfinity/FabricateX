import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { LogIn, Eye, EyeOff, Shield, User } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) navigate("/");
    else setError(result.error);
  };

  const fillDemo = (type) => {
    if (type === "admin") { setEmail("admin@fabricatex.com"); setPassword("admin123"); }
    else { setEmail("customer@example.com"); setPassword("customer123"); }
  };

  return (
    <>
      <Navbar />
      <main className="fx-auth-page">
        <div className="fx-auth-card">
          <div className="fx-auth-header">
            <div className="fx-auth-logo">⚙</div>
            <h2>Welcome back</h2>
            <p>Sign in to your FabricateX account</p>
          </div>

          {error && <div className="fx-alert fx-alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="fx-auth-form">
            <div className="fx-form-group">
              <label>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" required />
            </div>
            <div className="fx-form-group">
              <label>Password</label>
              <div className="fx-input-icon-right">
                <input type={showPw ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPw(!showPw)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="fx-btn fx-btn-primary w-100" disabled={loading}>
              <LogIn size={16} /> {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="fx-demo-creds">
            <p>Quick login with demo accounts:</p>
            <div className="fx-demo-btns">
              <button className="fx-demo-btn admin" onClick={() => fillDemo("admin")}>
                <Shield size={14} /> Admin Login
              </button>
              <button className="fx-demo-btn customer" onClick={() => fillDemo("customer")}>
                <User size={14} /> Customer Login
              </button>
            </div>
            <div className="fx-demo-info">
              <div><span>Admin:</span> <code>admin@fabricatex.com / admin123</code></div>
              <div><span>Customer:</span> <code>customer@example.com / customer123</code></div>
            </div>
          </div>

          <p className="fx-auth-switch">
            Don't have an account? <Link to="/register">Create one free</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
