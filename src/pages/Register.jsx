import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { UserPlus, Eye, EyeOff } from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError("Passwords do not match"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    const result = register(name, email, password);
    setLoading(false);
    if (result.success) navigate("/");
    else setError(result.error);
  };

  return (
    <>
      <Navbar />
      <main className="fx-auth-page">
        <div className="fx-auth-card">
          <div className="fx-auth-header">
            <div className="fx-auth-logo">⚙</div>
            <h2>Create account</h2>
            <p>Join FabricateX and start manufacturing</p>
          </div>

          {error && <div className="fx-alert fx-alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="fx-auth-form">
            <div className="fx-form-group">
              <label>Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="John Smith" required />
            </div>
            <div className="fx-form-group">
              <label>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" required />
            </div>
            <div className="fx-form-group">
              <label>Password</label>
              <div className="fx-input-icon-right">
                <input type={showPw ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)} placeholder="Min. 6 characters" required />
                <button type="button" onClick={() => setShowPw(!showPw)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="fx-form-group">
              <label>Confirm Password</label>
              <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)}
                placeholder="Repeat password" required />
            </div>
            <button type="submit" className="fx-btn fx-btn-primary w-100" disabled={loading}>
              <UserPlus size={16} /> {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="fx-auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
