import { useEffect, useRef,useState } from "react";

import Navbar from "../components/navbar.jsx";
import PrettyResponse from "../components/PrettyResponse.jsx";
import Chart from "chart.js/auto";

export default function Predict() {
  const [college, setCollege] = useState("");
  const [year, setYear] = useState("");
  const [result, setResult] = useState(null);
  const [featureImp, setFeatureImp] = useState(null);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!featureImp) return;

    const labels = featureImp.feature_importance.map(item => item.feature);
    const values = featureImp.feature_importance.map(item => item.importance);

    const ctx = canvasRef.current.getContext("2d");

    if (window.featureChart) {
      window.featureChart.destroy();
    }

    window.featureChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          label: "Feature Importance",
          data: values
        }]
      }
    });
  }, [featureImp]);


  async function handlePredict(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setFeatureImp(null);

    // 1️⃣ CALL PREDICT API
    const res = await fetch("http://localhost:8000/api/capital_predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        institute_name: college,
        year: year
      })
    });

    const data = await res.json();
    setResult(data);

    // 2️⃣ CALL FEATURE IMPORTANCE API (ONLY IF PREDICTION SUCCESSFUL)
    if (!data.error) {
      const fiRes = await fetch("http://localhost:8000/api/feature_imp");
      const fiData = await fiRes.json();
      setFeatureImp(fiData);
    }

    setLoading(false);
  }

  return (
    <>
      <Navbar />

      <div className="app-container">
        <div className="card">
          <h1>Predict Capital Expenditure</h1>

          <form onSubmit={handlePredict} className="controls">
            <label>Institute Name:</label>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            />

            <label>Year:</label>
            <input type="text" placeholder="2022-23"  value={year} onChange={(e) => setYear(e.target.value)} />

            <button style={styles.btn}>Predict</button>
          </form>

          {loading && <p> Running prediction...</p>}

          {result && (
            <PrettyResponse data={result} />
          )}

          {featureImp && (
            <div style={styles.chartBox}>
              <h3>Feature Importance</h3>
              <canvas ref={canvasRef} height="120"></canvas>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    width: "70%",
    margin: "40px auto",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
  },
  btn: {
    marginTop: "20px",
    padding: "12px",
    width: "100%",
    background: "#059669",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "17px",
    cursor: "pointer"
  },
  resultBox: {
    marginTop: "30px",
    padding: "20px",
    background: "#f3f3f3",
    borderRadius: "8px"
  },
  chartBox: {
    marginTop: "40px",
    padding: "20px",
    background: "#eef2ff",
    borderRadius: "8px"
  },
  pre: {
    background: "white",
    padding: "10px",
    borderRadius: "6px",
    fontSize: "14px"
  }
};
