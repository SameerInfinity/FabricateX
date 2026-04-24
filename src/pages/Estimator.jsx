import React, { useState, useRef, Suspense } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
import { useLoader } from "@react-three/fiber";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { Upload, FileCheck, AlertCircle, Download, ShoppingCart, RotateCcw } from "lucide-react";
import { toast } from "react-toastify";
import { generateQuotePDF } from "../utils/generatePDF";

const MATERIALS = [
  { name: "Stainless Steel", basePrice: 8.5, density: 7.9, color: "#a8a9ad" },
  { name: "Aluminum", basePrice: 3.2, density: 2.7, color: "#c0c0c0" },
  { name: "Mild Steel", basePrice: 1.8, density: 7.85, color: "#8a8a8a" },
  { name: "Brass", basePrice: 6.5, density: 8.5, color: "#d4a843" },
  { name: "Plastic (ABS)", basePrice: 2.1, density: 1.05, color: "#f0f0f0" },
];

const PROCESSES = [
  { name: "CNC Machining", multiplier: 1.0, laborRate: 85, minCost: 150 },
  { name: "Laser Cutting", multiplier: 0.6, laborRate: 60, minCost: 80 },
  { name: "3D Printing", multiplier: 0.4, laborRate: 45, minCost: 50 },
  { name: "Welding", multiplier: 0.8, laborRate: 70, minCost: 120 },
  { name: "Sheet Metal Fabrication", multiplier: 0.7, laborRate: 65, minCost: 100 },
];

const FINISHES = [
  { name: "As Machined", cost: 0 },
  { name: "Anodizing", cost: 45 },
  { name: "Powder Coating", cost: 55 },
  { name: "Electroplating", cost: 80 },
  { name: "Bead Blasting", cost: 30 },
  { name: "Polishing", cost: 60 },
];

const SIZES = [
  { label: "Small (< 50mm)", factor: 0.5, weight: 0.1 },
  { label: "Medium (50–200mm)", factor: 1.0, weight: 0.5 },
  { label: "Large (200–500mm)", factor: 1.8, weight: 2.0 },
  { label: "Extra Large (> 500mm)", factor: 3.0, weight: 8.0 },
];

const COMPLEXITY = [
  { label: "Simple", factor: 1.0 },
  { label: "Moderate", factor: 1.4 },
  { label: "Complex", factor: 1.9 },
  { label: "Very Complex", factor: 2.5 },
];

// INR conversion rate
const USD_TO_INR = 83;

function STLModel({ url }) {
  const geometry = useLoader(STLLoader, url);
  return (
    <mesh geometry={geometry} scale={0.01}>
      <meshStandardMaterial color="#0d6efd" metalness={0.6} roughness={0.3} />
    </mesh>
  );
}

function STLViewer({ url }) {
  return (
    <div className="fx-3d-viewer">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense fallback={<mesh><boxGeometry /><meshStandardMaterial color="#0d6efd" /></mesh>}>
          <STLModel url={url} />
        </Suspense>
        <OrbitControls enablePan enableZoom enableRotate />
      </Canvas>
      <div className="fx-viewer-hint">Drag to rotate · Scroll to zoom</div>
    </div>
  );
}

// Preview for non-STL CAD files
function CADFilePreview({ file }) {
  const ext = file.name.split(".").pop().toLowerCase();
  const icons = { pdf: "📄", dxf: "📐", dwg: "📐", step: "🔩", stp: "🔩" };
  const labels = { pdf: "PDF Drawing", dxf: "DXF Vector File", dwg: "DWG CAD File", step: "STEP 3D Model", stp: "STEP 3D Model" };
  return (
    <div className="fx-cad-preview">
      <div className="fx-cad-preview-icon">{icons[ext] || "📁"}</div>
      <div className="fx-cad-preview-info">
        <strong>{labels[ext] || "CAD File"}</strong>
        <span>{file.name}</span>
        <span className="fx-cad-note">
          {ext === "stl" ? "3D preview available" : "3D preview available for STL files only. Your file will be reviewed by our engineers."}
        </span>
      </div>
    </div>
  );
}

export default function Estimator() {
  const { user, placeOrder } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef();

  const [file, setFile] = useState(null);
  const [stlUrl, setStlUrl] = useState(null);
  const [material, setMaterial] = useState(MATERIALS[0]);
  const [process, setProcess] = useState(PROCESSES[0]);
  const [finish, setFinish] = useState(FINISHES[0]);
  const [size, setSize] = useState(SIZES[1]);
  const [complexity, setComplexity] = useState(COMPLEXITY[0]);
  const [quantity, setQuantity] = useState(1);
  const [ordered, setOrdered] = useState(false);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    if (f.name.toLowerCase().endsWith(".stl")) {
      setStlUrl(URL.createObjectURL(f));
    } else {
      setStlUrl(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (!f) return;
    setFile(f);
    if (f.name.toLowerCase().endsWith(".stl")) setStlUrl(URL.createObjectURL(f));
    else setStlUrl(null);
  };

  // Cost in INR
  const weightKg = size.weight;
  const materialCost = material.basePrice * weightKg * size.factor * quantity * USD_TO_INR;
  const processCost = process.laborRate * process.multiplier * complexity.factor * size.factor * quantity * USD_TO_INR;
  const finishCost = finish.cost * quantity * USD_TO_INR;
  const laborCost = process.laborRate * complexity.factor * quantity * USD_TO_INR;
  const subtotal = materialCost + processCost + finishCost + laborCost;
  const totalCost = Math.max(subtotal, process.minCost * quantity * USD_TO_INR);

  const deliveryDays = Math.ceil(
    (process.name === "3D Printing" ? 2 : process.name === "Laser Cutting" ? 3 : 5) *
    complexity.factor * (quantity > 10 ? 1.5 : 1)
  );

  const handleOrder = async () => {
    if (!user) { navigate("/login"); return; }
    const order = await placeOrder({
      material: material.name, process: process.name, finish: finish.name,
      size: size.label, complexity: complexity.label, quantity,
      materialCost: materialCost.toFixed(2), processCost: processCost.toFixed(2),
      finishCost: finishCost.toFixed(2), laborCost: laborCost.toFixed(2),
      totalCost: totalCost.toFixed(2), deliveryDays,
      fileName: file?.name || "No file uploaded",
    });
    setOrdered(true);
    toast.success(`Order ${order.id} placed! Confirmation email sent.`);
    setTimeout(() => navigate("/orders"), 2000);
  };

  const handleDownloadQuote = () => {
    generateQuotePDF({
      id: null,
      date: new Date().toLocaleDateString("en-IN"),
      file_name: file?.name || "N/A",
      material: material.name,
      process: process.name,
      finish: finish.name,
      size: size.label,
      complexity: complexity.label,
      quantity,
      material_cost: materialCost.toFixed(2),
      process_cost: processCost.toFixed(2),
      labor_cost: laborCost.toFixed(2),
      finish_cost: finishCost.toFixed(2),
      total_cost: totalCost.toFixed(2),
      delivery_days: deliveryDays,
    });
  };

  const resetForm = () => {
    setFile(null); setStlUrl(null); setQuantity(1);
    setMaterial(MATERIALS[0]); setProcess(PROCESSES[0]);
    setFinish(FINISHES[0]); setSize(SIZES[1]); setComplexity(COMPLEXITY[0]);
    setOrdered(false);
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="fx-page-hero compact">
          <div className="fx-container">
            <span className="fx-badge">Instant Pricing</span>
            <h1>Advanced Cost Estimator</h1>
            <p>Configure your part and get a real-time quote with delivery estimate.</p>
          </div>
        </section>

        <section className="fx-section">
          <div className="fx-container">
            <div className="fx-estimator-layout">
              {/* Left: Configuration */}
              <div className="fx-estimator-form">
                {/* File Upload */}
                <div className="fx-form-card">
                  <h4>1. Upload Design File</h4>
                  <div
                    className={`fx-dropzone${file ? " has-file" : ""}`}
                    onClick={() => fileRef.current.click()}
                    onDragOver={e => e.preventDefault()}
                    onDrop={handleDrop}
                  >
                    <input ref={fileRef} type="file" accept=".stl,.step,.stp,.dxf,.dwg,.pdf" hidden onChange={handleFile} />
                    {file ? (
                      <div className="fx-file-info">
                        <FileCheck size={32} className="text-success" />
                        <div>
                          <strong>{file.name}</strong>
                          <span>{(file.size / 1024).toFixed(1)} KB</span>
                        </div>
                      </div>
                    ) : (
                      <div className="fx-dropzone-inner">
                        <Upload size={32} />
                        <p>Drop your file here or click to browse</p>
                        <span>STL, STEP, DXF, DWG, PDF supported</span>
                      </div>
                    )}
                  </div>

                  {/* 3D Preview for STL */}
                  {stlUrl && <STLViewer url={stlUrl} />}

                  {/* Preview card for other CAD formats */}
                  {file && !stlUrl && <CADFilePreview file={file} />}
                </div>

                {/* Material */}
                <div className="fx-form-card">
                  <h4>2. Select Material</h4>
                  <div className="fx-material-grid">
                    {MATERIALS.map((m, i) => (
                      <button key={i} className={`fx-material-btn${material.name === m.name ? " selected" : ""}`} onClick={() => setMaterial(m)}>
                        <div className="fx-mat-swatch" style={{ background: m.color }} />
                        <span>{m.name}</span>
                        <small>₹{(m.basePrice * USD_TO_INR).toFixed(0)}/kg</small>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Process */}
                <div className="fx-form-card">
                  <h4>3. Manufacturing Process</h4>
                  <div className="fx-process-grid">
                    {PROCESSES.map((p, i) => (
                      <button key={i} className={`fx-process-btn${process.name === p.name ? " selected" : ""}`} onClick={() => setProcess(p)}>
                        <span>{p.name}</span>
                        <small>₹{(p.laborRate * USD_TO_INR).toFixed(0)}/hr</small>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Part Details */}
                <div className="fx-form-card">
                  <h4>4. Part Details</h4>
                  <div className="fx-form-row">
                    <div className="fx-form-group">
                      <label>Part Size</label>
                      <select value={size.label} onChange={e => setSize(SIZES.find(s => s.label === e.target.value))}>
                        {SIZES.map((s, i) => <option key={i}>{s.label}</option>)}
                      </select>
                    </div>
                    <div className="fx-form-group">
                      <label>Complexity</label>
                      <select value={complexity.label} onChange={e => setComplexity(COMPLEXITY.find(c => c.label === e.target.value))}>
                        {COMPLEXITY.map((c, i) => <option key={i}>{c.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="fx-form-row">
                    <div className="fx-form-group">
                      <label>Surface Finish</label>
                      <select value={finish.name} onChange={e => setFinish(FINISHES.find(f => f.name === e.target.value))}>
                        {FINISHES.map((f, i) => <option key={i}>{f.name}</option>)}
                      </select>
                    </div>
                    <div className="fx-form-group">
                      <label>Quantity</label>
                      <input type="number" min="1" max="10000" value={quantity}
                        onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Quote Summary */}
              <div className="fx-quote-panel">
                <div className="fx-quote-card sticky-top">
                  <div className="fx-quote-header">
                    <h4>Quotation Summary</h4>
                    <span className="fx-live-badge">Live</span>
                  </div>

                  <div className="fx-quote-config">
                    <div className="fx-qc-row"><span>Material</span><strong>{material.name}</strong></div>
                    <div className="fx-qc-row"><span>Process</span><strong>{process.name}</strong></div>
                    <div className="fx-qc-row"><span>Finish</span><strong>{finish.name}</strong></div>
                    <div className="fx-qc-row"><span>Size</span><strong>{size.label.split("(")[0].trim()}</strong></div>
                    <div className="fx-qc-row"><span>Complexity</span><strong>{complexity.label}</strong></div>
                    <div className="fx-qc-row"><span>Quantity</span><strong>{quantity} pcs</strong></div>
                  </div>

                  <div className="fx-quote-breakdown">
                    <h5>Cost Breakdown (INR)</h5>
                    <div className="fx-qb-row"><span>Material</span><span>₹{materialCost.toFixed(2)}</span></div>
                    <div className="fx-qb-row"><span>Process</span><span>₹{processCost.toFixed(2)}</span></div>
                    <div className="fx-qb-row"><span>Labor</span><span>₹{laborCost.toFixed(2)}</span></div>
                    <div className="fx-qb-row"><span>Finishing</span><span>₹{finishCost.toFixed(2)}</span></div>
                    <div className="fx-qb-total">
                      <span>Total Estimate</span>
                      <strong>₹{totalCost.toFixed(2)}</strong>
                    </div>
                  </div>

                  <div className="fx-delivery-box">
                    <span>Estimated Delivery</span>
                    <strong>{deliveryDays}–{deliveryDays + 2} business days</strong>
                  </div>

                  {!file && (
                    <div className="fx-quote-notice">
                      <AlertCircle size={14} />
                      <span>Upload a design file to finalize your order</span>
                    </div>
                  )}

                  <button className="fx-btn fx-btn-primary w-100" onClick={handleOrder} disabled={ordered}>
                    <ShoppingCart size={16} />
                    {ordered ? "Order Placed!" : user ? "Place Order" : "Login to Order"}
                  </button>

                  <button className="fx-btn fx-btn-outline w-100 mt-2" onClick={handleDownloadQuote}>
                    <Download size={16} /> Download Quote
                  </button>

                  <button className="fx-btn fx-btn-ghost w-100 mt-2" onClick={resetForm}>
                    <RotateCcw size={14} /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
