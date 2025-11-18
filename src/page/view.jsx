import { useEffect, useState } from "react";
import Navbar from "../components/navbar.jsx";

export default function ViewData() {
  const [files, setFiles] = useState({ pdfs: [], csvs: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/storage/list_all")
      .then(res => res.json())
      .then(data => {
        setFiles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />

      <div className="app-container">
        <div className="card">
          <h1 style={styles.heading}>Stored Files</h1>

          {loading && <p style={styles.loading}>Loading...</p>}

          {!loading && (
            <div style={{overflowX:'auto'}}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.row}>
                    <th style={styles.th}>File Name</th>
                    <th style={styles.th}>Type</th>
                    <th style={styles.th}>Size (KB)</th>
                    <th style={styles.th}>Download</th>
                  </tr>
                </thead>

                <tbody>
                  {files.pdfs?.map((f, i) => (
                    <tr key={i} style={styles.row}>
                      <td style={styles.td}>{f.name}</td>
                      <td style={styles.td}>PDF</td>
                      <td style={styles.td}>{(f.size / 1024).toFixed(1)}</td>
                      <td style={styles.td}>
                        <a style={styles.link} href={f.url} target="_blank" rel="noreferrer">
                          Download
                        </a>
                      </td>
                    </tr>
                  ))}

                  {files.csvs?.map((f, i) => (
                    <tr key={i} style={styles.row}>
                      <td style={styles.td}>{f.name}</td>
                      <td style={styles.td}>CSV</td>
                      <td style={styles.td}>{(f.size / 1024).toFixed(1)}</td>
                      <td style={styles.td}>
                        <a style={styles.link} href={f.url} target="_blank" rel="noreferrer">
                          Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    width: "90%",
    margin: "40px auto",
    background: "white",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
  },
  heading: {
    marginBottom: "20px",
    fontSize: "26px",
    color: "#111827"
  },
  loading: {
    fontSize: "18px",
    color: "#555"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  },
  th: {
    color: "#000000ff",
    textAlign: "left",
    padding: "12px",
    background: "#f1f5f9",
    fontWeight: "600",
    borderBottom: "2px solid #e5e7eb"
  },
  td: {
    color:" #000000ff",
    padding: "10px 12px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "15px"
  },
  row: {
    background: "white"
  },
  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "500"
  }
};
