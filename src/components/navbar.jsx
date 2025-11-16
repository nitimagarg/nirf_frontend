import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="app-container">
      <div className="site-nav">
        <div className="brand">
          <span className="logo" aria-hidden></span>
          <div>
            <div style={{fontSize:16,color:'#f1f5f9',fontWeight:700,letterSpacing:'0.5px'}}>NIRF Budget</div>
            <div style={{fontSize:11,color:'#94a3b8',letterSpacing:'0.3px'}}>Capital Expenditure Analytics</div>
          </div>
        </div>

        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/view">View</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/predict">Predict</Link>
        </div>
      </div>
    </header>
  );
}
