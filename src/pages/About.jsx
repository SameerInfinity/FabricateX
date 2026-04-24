import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowRight, Target, Eye, Heart, Cpu } from "lucide-react";

const team = [
  { name: "Marcus Chen", role: "Chief Engineer", initials: "MC" },
  { name: "Sarah Williams", role: "Manufacturing Lead", initials: "SW" },
  { name: "David Okafor", role: "Quality Director", initials: "DO" },
  { name: "Priya Sharma", role: "CAD Specialist", initials: "PS" },
];

const values = [
  { icon: <Target size={24} />, title: "Mission", desc: "Make fabrication quoting fast, transparent, and reliable for every engineer and product team." },
  { icon: <Eye size={24} />, title: "Vision", desc: "Empower manufacturers with digital tools for smarter, faster production decisions." },
  { icon: <Heart size={24} />, title: "Values", desc: "Quality, speed, transparency, and technical expertise in every project we take on." },
  { icon: <Cpu size={24} />, title: "Capabilities", desc: "Full-service fabrication from concept to delivery — CNC, laser, 3D printing, welding, and more." },
];

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="fx-page-hero">
          <div className="fx-container">
            <span className="fx-badge">Our Story</span>
            <h1>Built by Engineers, for Engineers</h1>
            <p>FabricateX combines 15+ years of manufacturing expertise with modern digital tools to simplify how the world makes things.</p>
          </div>
        </section>

        <section className="fx-section">
          <div className="fx-container">
            <div className="fx-about-intro">
              <div className="fx-about-text">
                <span className="fx-label">Company Introduction</span>
                <h2>Precision Manufacturing, Simplified</h2>
                <p>FabricateX was founded to bridge the gap between engineering design and physical manufacturing. We combine modern digital workflows with industrial fabrication expertise to help product teams move from concept to production faster and with more confidence.</p>
                <p>Our platform handles everything from instant cost estimation and CAD file review to production tracking and delivery — all in one place.</p>
                <ul className="fx-about-list">
                  <li>Customer-first approach with clear communication and timely quotes</li>
                  <li>Engineering-driven with DFM reviews before every production run</li>
                  <li>Industry-ready for automotive, aerospace, robotics, and consumer products</li>
                </ul>
                <Link to="/estimator" className="fx-btn fx-btn-primary">
                  Start a Project <ArrowRight size={16} />
                </Link>
              </div>
              <div className="fx-about-stats-panel">
                <div className="fx-asp-item"><h3>15+</h3><p>Years Experience</p></div>
                <div className="fx-asp-item"><h3>2,500+</h3><p>Projects Delivered</p></div>
                <div className="fx-asp-item"><h3>300+</h3><p>Happy Clients</p></div>
                <div className="fx-asp-item"><h3>99%</h3><p>On-Time Rate</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="fx-section fx-section-alt">
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-label">Core Principles</span>
              <h2>What Drives Us</h2>
            </div>
            <div className="fx-values-grid">
              {values.map((v, i) => (
                <div key={i} className="fx-value-card">
                  <div className="fx-value-icon">{v.icon}</div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fx-section">
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-label">The Team</span>
              <h2>Meet Our Experts</h2>
            </div>
            <div className="fx-team-grid">
              {team.map((t, i) => (
                <div key={i} className="fx-team-card">
                  <div className="fx-team-avatar">{t.initials}</div>
                  <h5>{t.name}</h5>
                  <p>{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fx-cta-section">
          <div className="fx-container fx-cta-inner">
            <div>
              <h2>Trusted by engineers worldwide</h2>
              <p>Join hundreds of product teams who rely on FabricateX for precision manufacturing.</p>
            </div>
            <Link to="/estimator" className="fx-btn fx-btn-white fx-btn-lg">
              Get a Quote <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
