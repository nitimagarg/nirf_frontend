import { useState } from "react";
import TableauEmbed from "../components/TableauEmbedded.jsx";
import Navbar from "../components/navbar.jsx";

export default function MultiDashboardPage() {
  const dashboards = [
    {
      name: "Dashboard 1",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/Dashboard1",
    },
    {
      name: "Dashboard 2",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/Dashboard2",
    },
    {
      name: "Dashboard 3",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/CentralUniversities",
    },
    {
      name: "Dashboard 4",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/IIITs",
    },
    {
      name: "Dashboard 5",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/IISER",
    },
    {
      name: "Dashboard 6",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/IIT",
    },
    {
      name: "Dashboard 7",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/NIT",
    },
    {
      name: "Dashboard 8",
      src: "https://prod-in-a.online.tableau.com/t/bsaurabh719-7bf51621b3/views/Book1/Dashboard8",
    },

  ];

  const [current, setCurrent] = useState(0);

  const nextDash = () => setCurrent((current + 1) % dashboards.length);
  const prevDash = () =>
    setCurrent((current - 1 + dashboards.length) % dashboards.length);

  return (
    <>
      <Navbar />
      <div className="app-container">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800',
            background: 'linear-gradient(135deg, #60a5fa 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '10px'
          }}>
            Tableau Dashboards
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Interactive data visualizations and analytics</p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginBottom: "30px",
          flexWrap: "wrap",
          padding: "0 10px"
        }}>
          {dashboards.map((d, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                padding: "10px 20px",
                borderRadius: "10px",
                border: current === i ? "2px solid #3b82f6" : "1px solid rgba(255, 255, 255, 0.1)",
                background: current === i 
                  ? "linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(6, 182, 212, 0.3) 100%)"
                  : "rgba(30, 41, 59, 0.5)",
                color: current === i ? "#60a5fa" : "#cbd5e1",
                cursor: "pointer",
                fontWeight: current === i ? "700" : "500",
                transition: "all 0.3s ease",
                boxShadow: current === i ? "0 4px 12px rgba(59, 130, 246, 0.3)" : "none"
              }}
              onMouseEnter={(e) => {
                if (current !== i) {
                  e.target.style.background = "rgba(30, 41, 59, 0.8)";
                  e.target.style.borderColor = "rgba(59, 130, 246, 0.3)";
                }
              }}
              onMouseLeave={(e) => {
                if (current !== i) {
                  e.target.style.background = "rgba(30, 41, 59, 0.5)";
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                }
              }}
            >
              {d.name}
            </button>
          ))}
        </div>

        {/* Card holding the dashboard */}
        <div className="card" style={{ padding: "30px" }}>
          <TableauEmbed src={dashboards[current].src} height="650px" />

          {/* Navigation Buttons */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "25px",
            gap: "15px"
          }}>
            <button
              onClick={prevDash}
              className="secondary-btn"
              style={{
                padding: "12px 24px",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}
            >
              ⬅ Previous
            </button>

            <button
              onClick={nextDash}
              className="primary-btn"
              style={{
                padding: "12px 24px",
                fontSize: "16px",
                background: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              Next ➡
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
