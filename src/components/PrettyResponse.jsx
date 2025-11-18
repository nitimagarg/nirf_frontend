import React from "react";

function formatCurrency(val) {
  try {
    const n = Number(val);
    if (Number.isFinite(n)) return "₹" + n.toLocaleString();
  } catch (e) {}
  return val;
}

export default function PrettyResponse({ data }) {
  if (!data) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert("Response copied to clipboard");
  };

  // If backend returned plain text
  if (typeof data === "string") {
    return (
      <div className="card output-box">
        <strong>Message</strong>
        <pre>{data}</pre>
      </div>
    );
  }

  // -------------------------------------------------------
  // 1 Handle NEW FILE UPLOAD RESPONSE
  // -------------------------------------------------------
  if (data.status === "ok" && Array.isArray(data.results)) {
    return (
      <div className="card output-box">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <strong>Upload Results</strong>
          <button className="secondary-btn" onClick={handleCopy}>Copy JSON</button>
        </div>

        {data.results.map((item, i) => {
          const res = item.result;

          return (
            <div key={i} style={{ marginTop: 15, border: "1px solid #e5e7eb", padding: 12, borderRadius: 8 }}>
              <h4 style={{ marginBottom: 8 }}>{item.filename}</h4>

              <p><strong>Status:</strong> {res.status}</p>
              <p><strong>Duplicate in DB:</strong> {res.db_duplicate ? "Yes" : "No"}</p>

              {/* PDF Upload Block */}
              {res.pdf_upload_result && (
                <div style={{ marginTop: 10 }}>
                  <strong>PDF Upload</strong>
                  <div className="key-val">
                    <div className="label">Uploaded</div>
                    <div className="value">{String(res.pdf_upload_result.uploaded)}</div>
                  </div>
                  <div className="key-val">
                    <div className="label">Storage Path</div>
                    <div className="value">{res.pdf_upload_result.path}</div>
                  </div>
                  <div className="key-val">
                    <div className="label">Public URL</div>
                    <div className="value">
                      <a href={res.pdf_upload_result.public_url} target="_blank" rel="noreferrer">
                        {res.pdf_upload_result.public_url}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* CSV Upload Block */}
              {res.csv_result && (
                <div style={{ marginTop: 10 }}>
                  <strong>CSV Upload</strong>
                  <div className="key-val">
                    <div className="label">CSV File</div>
                    <div className="value">{res.csv_result.csv}</div>
                  </div>
                  <div className="key-val">
                    <div className="label">Row Count</div>
                    <div className="value">{res.csv_result.row_count}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // -------------------------------------------------------
  // 2Handle Prediction API (old output)
  // ------------------------------------------------------- 
  return (
    <div className="card output-box">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <strong>Server Response</strong>
        <button className="secondary-btn" onClick={handleCopy}>Copy JSON</button>
      </div>

      {data.error && (
        <div style={{ background: "#fee2e2", padding: 10, borderRadius: 6, marginTop: 10 }}>
          {data.error}
        </div>
      )}

      {data.predicted_total_capital_expenditure && (
        <div className="key-val" style={{ marginTop: 10 }}>
          <div className="label">Predicted Capital Expenditure</div>
          <div className="value">{formatCurrency(data.predicted_total_capital_expenditure)}</div>
        </div>
      )}

      {data.input_values && (
        <div style={{ marginTop: 10 }}>
          <strong>Values Retrieved from DB</strong>
          {Object.entries(data.input_values).map(([k, v]) => (
            <div key={k} className="key-val">
              <div className="label">{k}</div>
              <div className="value">{v}</div>
            </div>
          ))}
        </div>
      )}

      {/* Fallback raw JSON */}
      <pre style={{ marginTop: 12, whiteSpace: "pre-wrap" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
