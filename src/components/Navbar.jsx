import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard, Package, Kanban } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setDropdownOpen(false); }, [location]);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => { logout(); navigate("/"); };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/estimator", label: "Get Quote" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className={`fx-navbar${scrolled ? " scrolled" : ""}`}>
      <div className="fx-navbar-inner">
        <Link to="/" className="fx-brand">
          <span className="fx-brand-icon">⚙</span>
          Fabricate<span>X</span>
        </Link>

        <ul className={`fx-nav-links${open ? " open" : ""}`}>
          {navLinks.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={`fx-nav-link${isActive(l.to) ? " active" : ""}`}>
                {l.label}
              </Link>
            </li>
          ))}
          {user?.role === "admin" && (
            <li>
              <Link to="/admin" className={`fx-nav-link${isActive("/admin") ? " active" : ""}`}>
                Admin
              </Link>
            </li>
          )}
        </ul>

        <div className="fx-nav-actions">
          {user ? (
            <div className="fx-user-menu" onMouseLeave={() => setDropdownOpen(false)}>
              <button className="fx-user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className="fx-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <span className="fx-user-name">{user.name.split(" ")[0]}</span>
                <ChevronDown size={14} />
              </button>
              {dropdownOpen && (
                <div className="fx-dropdown">
                  <Link to="/profile" className="fx-dropdown-item">
                    <User size={15} /> Profile
                  </Link>
                  <Link to="/orders" className="fx-dropdown-item">
                    <Package size={15} /> My Orders
                  </Link>
                  {user.role === "admin" && (
                    <Link to="/admin" className="fx-dropdown-item">
                      <LayoutDashboard size={15} /> Admin Panel
                    </Link>
                  )}
                  {user.role === "admin" && (
                    <Link to="/kanban" className="fx-dropdown-item">
                      <Kanban size={15} /> Job Kanban
                    </Link>
                  )}
                  <div className="fx-dropdown-divider" />
                  <button className="fx-dropdown-item danger" onClick={handleLogout}>
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="fx-btn-ghost">Login</Link>
              <Link to="/register" className="fx-btn-primary">Get Started</Link>
            </>
          )}
        </div>

        <button className="fx-hamburger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="fx-mobile-menu">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} className={`fx-mobile-link${isActive(l.to) ? " active" : ""}`}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/profile" className="fx-mobile-link">Profile</Link>
              <Link to="/orders" className="fx-mobile-link">My Orders</Link>
              {user.role === "admin" && <Link to="/admin" className="fx-mobile-link">Admin</Link>}
              <button className="fx-mobile-link danger-link" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="fx-mobile-link">Login</Link>
              <Link to="/register" className="fx-mobile-link">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
