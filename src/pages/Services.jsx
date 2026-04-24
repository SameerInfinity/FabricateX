import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Cpu, Scissors, Layers, Flame, Wrench, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    icon: <Cpu size={36} />, title: "CNC Machining", tag: "Most Popular",
    desc: "High-precision subtractive manufacturing for metals and plastics. Ideal for complex geometries, tight tolerances, and production-grade parts.",
    features: ["Tolerances to ±0.005mm", "3, 4 & 5-axis machining", "Milling, turning, drilling", "Batch sizes 1–10,000+"],
    materials: ["Aluminum", "Stainless Steel", "Mild Steel", "Brass", "Titanium"],
    lead: "3–7 days"
  },
  {
    icon: <Scissors size={36} />, title: "Laser Cutting",
    desc: "Fast, clean cuts on flat sheet materials. Perfect for enclosures, brackets, signage, and intricate 2D profiles.",
    features: ["Up to 25mm steel", "±0.1mm accuracy", "CO₂ and fiber laser", "Instant DXF/DWG quoting"],
    materials: ["Mild Steel", "Stainless Steel", "Aluminum", "Acrylic", "Brass"],
    lead: "2–5 days"
  },
  {
    icon: <Layers size={36} />, title: "3D Printing",
    desc: "Rapid prototyping and low-volume production using FDM, SLA, and SLS technologies. Great for concept models and functional prototypes.",
    features: ["FDM, SLA, SLS options", "Layer resolution to 0.05mm", "Multi-material support", "Same-day prototypes"],
    materials: ["PLA", "ABS", "PETG", "Nylon", "Resin"],
    lead: "1–3 days"
  },
  {
    icon: <Flame size={36} />, title: "Welding & Assembly",
    desc: "Structural and precision welding for frames, assemblies, and custom fabrications. TIG, MIG, and spot welding available.",
    features: ["TIG, MIG, spot welding", "Stainless & aluminum", "Post-weld finishing", "Assembly & inspection"],
    materials: ["Mild Steel", "Stainless Steel", "Aluminum", "Titanium"],
    lead: "5–10 days"
  },
  {
    icon: <Wrench size={36} />, title: "Sheet Metal Fabrication",
    desc: "Bending, punching, forming, and finishing for enclosures, panels, and structural components.",
    features: ["Bending to ±0.5°", "Punching & forming", "Powder coat & anodize", "Prototype to production"],
    materials: ["Mild Steel", "Stainless Steel", "Aluminum", "Galvanized"],
    lead: "4–8 days"
  },
];

const finishes = [
  { name: "Anodizing", desc: "Corrosion-resistant oxide layer for aluminum parts. Available in clear, black, and custom colors." },
  { name: "Powder Coating", desc: "Durable, decorative finish for steel and aluminum. Wide color range." },
  { name: "Electroplating", desc: "Zinc, nickel, or chrome plating for corrosion protection and aesthetics." },
  { name: "Bead Blasting", desc: "Uniform matte surface finish for a clean, professional appearance." },
  { name: "Polishing", desc: "Mirror or brushed finish for stainless steel and aluminum." },
  { name: "As Machined", desc: "Standard machined surface finish, Ra 1.6–3.2 µm." },
];

export default function Services() {
  return (
    <>
      <Navbar />
      <main>
        <section className="fx-page-hero">
          <div className="fx-container">
            <span className="fx-badge">Manufacturing Capabilities</span>
            <h1>Complete Fabrication Services</h1>
            <p>From rapid prototypes to full production runs — precision manufacturing at every scale.</p>
            <Link to="/estimator" className="fx-btn fx-btn-primary fx-btn-lg">
              Get Instant Quote <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        <section className="fx-section">
          <div className="fx-container">
            <div className="fx-services-detail-grid">
              {services.map((s, i) => (
                <div key={i} className="fx-service-detail-card">
                  <div className="fx-sdc-header">
                    <div className="fx-sdc-icon">{s.icon}</div>
                    <div>
                      <div className="fx-sdc-title-row">
                        <h3>{s.title}</h3>
                        {s.tag && <span className="fx-tag-popular">{s.tag}</span>}
                      </div>
                      <span className="fx-lead-time">Lead time: {s.lead}</span>
                    </div>
                  </div>
                  <p>{s.desc}</p>
                  <div className="fx-sdc-features">
                    {s.features.map((f, j) => (
                      <div key={j} className="fx-sdc-feature">
                        <CheckCircle size={14} /> {f}
                      </div>
                    ))}
                  </div>
                  <div className="fx-sdc-materials">
                    <span className="fx-sdc-mat-label">Materials:</span>
                    {s.materials.map((m, j) => <span key={j} className="fx-mat-chip">{m}</span>)}
                  </div>
                  <Link to="/estimator" className="fx-btn fx-btn-primary w-100 mt-3">
                    Quote This Process
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fx-section fx-section-alt">
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-label">Surface Finishing</span>
              <h2>Post-Processing Options</h2>
              <p>Enhance appearance, corrosion resistance, and functionality with our finishing services.</p>
            </div>
            <div className="fx-finishes-grid">
              {finishes.map((f, i) => (
                <div key={i} className="fx-finish-card">
                  <h5>{f.name}</h5>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fx-cta-section">
          <div className="fx-container fx-cta-inner">
            <div>
              <h2>Ready to get started?</h2>
              <p>Upload your design and receive an instant quote for any of our services.</p>
            </div>
            <Link to="/estimator" className="fx-btn fx-btn-white fx-btn-lg">
              Start Your Quote <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
