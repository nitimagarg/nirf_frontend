import Navbar from "../components/navbar.jsx";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />

      <div className="app-container">
        <div className="hero-section">
          <h1>NIRF Budget Analytics</h1>
          <p>
            An intelligent system for analyzing and predicting capital expenditure for educational institutions. 
            Upload NIRF data, extract insights, and forecast budget allocations using advanced machine learning models.
          </p>
          
          <div className="hero-features">
            <div className="hero-feature-item">
              <span className="icon">🤖</span>
              <span>AI-Powered Predictions</span>
            </div>
            <div className="hero-feature-item">
              <span className="icon">📊</span>
              <span>Data Analytics</span>
            </div>
            <div className="hero-feature-item">
              <span className="icon">⚡</span>
              <span>Fast Processing</span>
            </div>
            <div className="hero-feature-item">
              <span className="icon">🔒</span>
              <span>Secure Storage</span>
            </div>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="number">100%</span>
              <span className="label">Accurate Extraction</span>
            </div>
            <div className="hero-stat">
              <span className="number">ML</span>
              <span className="label">Powered Models</span>
            </div>
            <div className="hero-stat">
              <span className="number">24/7</span>
              <span className="label">System Availability</span>
            </div>
          </div>

          <div className="scroll-indicator">
            ↓ Explore Features Below ↓
          </div>
        </div>

        <div className="buttons-section">
          <h2 style={{textAlign:'center', marginBottom:'10px', color:'#cbd5e1', fontSize:'2rem'}}>Quick Actions</h2>
          <p style={{textAlign:'center', color:'#94a3b8', marginBottom:'40px'}}>Choose a feature to get started</p>
          
          <div className="feature-grid">
            <div className="feature-card" onClick={() => navigate("/view")}>
              <span className="feature-icon">📁</span>
              <h3>View Stored Files</h3>
              <p>Browse and download all uploaded PDFs and generated CSV reports from the system.</p>
            </div>

            <div className="feature-card" onClick={() => navigate("/upload")}>
              <span className="feature-icon">⬆️</span>
              <h3>Upload PDF</h3>
              <p>Upload single or multiple NIRF PDF documents for data extraction and analysis.</p>
            </div>

            <div className="feature-card" onClick={() => navigate("/predict")}>
              <span className="feature-icon">📊</span>
              <h3>Predict Expenditure</h3>
              <p>Generate capital expenditure predictions using machine learning models.</p>
            </div>

            <div className="feature-card" onClick={() => navigate("/dashboardPage")}>
              <span className="feature-icon">📈</span>
              <h3>Tableau Visualization</h3>
              <p>Interactive data visualization dashboard.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
