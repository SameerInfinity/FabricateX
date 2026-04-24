import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="fx-footer">
      <div className="fx-footer-top">
        <div className="fx-footer-brand">
          <div className="fx-brand-footer">
            <span className="fx-brand-icon">⚙</span>
            Fabricate<span>X</span>
          </div>
          <p>Precision manufacturing and smart fabrication services for engineers, designers, and product teams worldwide.</p>
          <div className="fx-social-links">
            <a href="#" aria-label="LinkedIn"><ExternalLink size={18} /></a>
            <a href="#" aria-label="Twitter"><ExternalLink size={18} /></a>
            <a href="#" aria-label="YouTube"><ExternalLink size={18} /></a>
          </div>
        </div>

        <div className="fx-footer-col">
          <h6>Services</h6>
          <Link to="/services">CNC Machining</Link>
          <Link to="/services">Laser Cutting</Link>
          <Link to="/services">3D Printing</Link>
          <Link to="/services">Sheet Metal</Link>
          <Link to="/services">Welding</Link>
        </div>

        <div className="fx-footer-col">
          <h6>Platform</h6>
          <Link to="/estimator">Cost Estimator</Link>
          <Link to="/orders">Order Tracking</Link>
          <Link to="/profile">My Account</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="fx-footer-col">
          <h6>Contact</h6>
          <div className="fx-contact-item"><MapPin size={14} /><span>123 Industrial Ave, Manufacturing City, USA</span></div>
          <div className="fx-contact-item"><Mail size={14} /><span>contact@fabricatex.com</span></div>
          <div className="fx-contact-item"><Phone size={14} /><span>+1 (555) 123-4567</span></div>
        </div>
      </div>

      <div className="fx-footer-bottom">
        <p>© {new Date().getFullYear()} FabricateX. All rights reserved.</p>
        <div className="fx-footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
