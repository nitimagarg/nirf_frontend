import { useState } from "react";
import Navbar from "../components/navbar.jsx";
import PrettyResponse from "../components/PrettyResponse.jsx";

export default function Upload() {
  const [singleFile, setSingleFile] = useState(null);
  const [folderFiles, setFolderFiles] = useState([]);
  const [collegeType, setCollegeType] = useState("");
  const [result, setResult] = useState(null);

  // ---------- SINGLE PDF ----------
  function handleSingleFile(e) {
    setSingleFile(e.target.files[0]);
    setFolderFiles([]); // clear folder mode
  }

  // ---------- FOLDER UPLOAD ----------
  function handleFolderSelect(e) {
    const files = Array.from(e.target.files).filter(f =>
      f.name.toLowerCase().endsWith(".pdf")
    );
    setFolderFiles(files);
    setSingleFile(null); // clear single mode
  }

  // ---------- SUBMIT ----------
  async function handleUpload(e) {
    e.preventDefault();

    if (!singleFile && folderFiles.length === 0) {
      alert("Select a PDF or a folder containing PDFs.");
      return;
    }

    const formData = new FormData();
    formData.append("college_type", collegeType);

    if (singleFile) {
      formData.append("file", singleFile);
    } else {
      folderFiles.forEach((pdf) => {
        formData.append("folder_files", pdf); // backend expects folder_files
      });
    }

    setResult("⏳ Uploading...");

    const res = await fetch("http://localhost:8000/api/upload/pdf", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    setResult(data);
  }

  return (
    <>
      <Navbar />
      <div className="app-container">
        <div className="card">
          <h1>Upload PDF / Folder</h1>

          <form onSubmit={handleUpload} className="controls">
            <label>Upload a Single PDF:</label>
            <input type="file" accept="application/pdf" onChange={handleSingleFile} />

            <p style={{ margin: "10px 0" }}>OR</p>

            <label>Upload a Folder (PDFs only):</label>
            <input
              type="file"
              webkitdirectory="true"
              directory="true"
              multiple
              onChange={handleFolderSelect}
            />

            {folderFiles.length > 0 && (
              <p>📁 {folderFiles.length} PDF(s) selected</p>
            )}

            <label>College Type:</label>
            <input
              type="text"
              value={collegeType}
              onChange={(e) => setCollegeType(e.target.value)}
              required
            />

            <button style={styles.btn}>Upload</button>
          </form>

          {result && (
            <PrettyResponse data={result} />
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
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "17px",
    cursor: "pointer"
  },
  output: {
    marginTop: "20px",
    background: "#f3f3f3",
    padding: "20px",
    borderRadius: "8px"
  }
};
