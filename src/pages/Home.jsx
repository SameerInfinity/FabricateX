import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Cpu, Scissors, Layers, Flame, Wrench, ArrowRight,
  ShieldCheck, Zap, Clock, Award, ChevronRight
} from "lucide-react";

const services = [
  { icon: <Cpu size={28} />, title: "CNC Machining", desc: "High-precision milling, turning, and drilling for complex geometries." },
  { icon: <Scissors size={28} />, title: "Laser Cutting", desc: "Clean, accurate cuts on sheet metal, acrylic, and composites." },
  { icon: <Layers size={28} />, title: "3D Printing", desc: "Rapid prototyping with FDM, SLA, and SLS technologies." },
  { icon: <Flame size={28} />, title: "Welding", desc: "TIG, MIG, and structural welding for assemblies and frames." },
  { icon: <Wrench size={28} />, title: "Sheet Metal", desc: "Bending, punching, and forming for enclosures and brackets." },
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "2,500+", label: "Projects Completed" },
  { value: "300+", label: "Happy Clients" },
  { value: "99%", label: "On-Time Delivery" },
];

const features = [
  { icon: <ShieldCheck size={24} />, title: "ISO Certified Quality", desc: "Every part meets strict dimensional and surface finish tolerances." },
  { icon: <Zap size={24} />, title: "Fast Turnaround", desc: "Prototypes in 3–5 days. Production runs in 7–14 days." },
  { icon: <Clock size={24} />, title: "Real-Time Tracking", desc: "Monitor your order from design review to delivery." },
  { icon: <Award size={24} />, title: "Expert Engineers", desc: "DFM reviews and manufacturing guidance on every order." },
];

const steps = [
  { num: "01", title: "Upload Design", desc: "Upload your CAD file (STL, STEP, DXF, DWG, PDF)" },
  { num: "02", title: "Configure Options", desc: "Select material, process, finish, and quantity" },
  { num: "03", title: "Get Instant Quote", desc: "Real-time cost and delivery time estimation" },
  { num: "04", title: "Place Order", desc: "Confirm and track your order to delivery" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="fx-hero">
          <div className="fx-hero-bg" />
          <div className="fx-container fx-hero-content">
            <div className="fx-hero-text">
              <span className="fx-badge">Precision Manufacturing Platform</span>
              <h1>
                Smart Fabrication<br />
                <span className="fx-gradient-text">From Design to Delivery</span>
              </h1>
              <p>
                Upload your CAD files, configure materials and processes, get instant quotes,
                and track your orders — all in one industrial-grade platform.
              </p>
              <div className="fx-hero-actions">
                <Link to="/estimator" className="fx-btn fx-btn-primary fx-btn-lg">
                  Get Instant Quote <ArrowRight size={18} />
                </Link>
                <Link to="/services" className="fx-btn fx-btn-outline fx-btn-lg">
                  Explore Services
                </Link>
              </div>
              <div className="fx-hero-trust">
                <span>✓ No commitment required</span>
                <span>✓ Instant pricing</span>
                <span>✓ ISO certified</span>
              </div>
            </div>
            <div className="fx-hero-panel">
              <div className="fx-panel-header">
                <div className="fx-panel-dots">
                  <span /><span /><span />
                </div>
                <span>Live Estimator</span>
              </div>
              <div className="fx-panel-body">
                <div className="fx-panel-row"><span>Material</span><strong>Stainless Steel</strong></div>
                <div className="fx-panel-row"><span>Process</span><strong>CNC Machining</strong></div>
                <div className="fx-panel-row"><span>Quantity</span><strong>10 pcs</strong></div>
                <div className="fx-panel-row"><span>Finish</span><strong>Anodized</strong></div>
                <div className="fx-panel-divider" />
                <div className="fx-panel-row total"><span>Estimated Cost</span><strong>₹2,84,000</strong></div>
                <div className="fx-panel-row"><span>Delivery</span><strong>7–10 days</strong></div>
                <Link to="/estimator" className="fx-btn fx-btn-primary w-100 mt-3">
                  Calculate My Part
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="fx-stats-bar">
          <div className="fx-container">
            <div className="fx-stats-grid">
              {stats.map((s, i) => (
                <div key={i} className="fx-stat-item">
                  <h3>{s.value}</h3>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="fx-section">
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-label">Manufacturing Capabilities</span>
              <h2>End-to-End Fabrication Services</h2>
              <p>From rapid prototypes to full production runs — we handle every step.</p>
            </div>
            <div className="fx-services-grid">
              {services.map((s, i) => (
                <div key={i} className="fx-service-card">
                  <div className="fx-service-icon">{s.icon}</div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                  <Link to="/services" className="fx-card-link">
                    Learn more <ChevronRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="fx-section fx-section-dark">
          <div className="fx-container">
            <div className="fx-section-header light">
              <span className="fx-label">Simple Process</span>
              <h2>How FabricateX Works</h2>
              <p>From file upload to finished part in four simple steps.</p>
            </div>
            <div className="fx-steps-grid">
              {steps.map((s, i) => (
                <div key={i} className="fx-step-card">
                  <div className="fx-step-num">{s.num}</div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="fx-section">
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-label">Why Choose Us</span>
              <h2>Built for Engineers & Manufacturers</h2>
            </div>
            <div className="fx-features-grid">
              {features.map((f, i) => (
                <div key={i} className="fx-feature-card">
                  <div className="fx-feature-icon">{f.icon}</div>
                  <div>
                    <h5>{f.title}</h5>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="fx-cta-section">
          <div className="fx-container fx-cta-inner">
            <div>
              <h2>Ready to manufacture your part?</h2>
              <p>Upload your design and get a quote in under 60 seconds.</p>
            </div>
            <div className="fx-cta-actions">
              <Link to="/estimator" className="fx-btn fx-btn-white fx-btn-lg">
                Start Estimating <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="fx-btn fx-btn-outline-white fx-btn-lg">
                Talk to an Engineer
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
