import React, { useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import History from "./History";

function Dashboard({ doctorName, onLogout }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("upload");
  const [reportGenerated, setReportGenerated] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select an image first");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        "http://127.0.0.1:5000/upload",
        formData,
        {
          headers: {
            Authorization: "demo-token",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(res.data);
      setReportGenerated(false);
      setFile(null);
      setPreview(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to upload image");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = async () => {
    if (!result) {
      setError("No prediction available");
      return;
    }

    try {
      const response = await axios.get(
        "http://127.0.0.1:5000/generate_report",
        {
          headers: {
            Authorization: "demo-token",
          },
        }
      );

      setReportGenerated(true);
      alert("Report generated successfully!");
    } catch (err) {
      setError("Failed to generate report");
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setReportGenerated(false);
    setError("");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>🏥 Medical Diagnosis Portal</h1>
          <p>Doctor: <strong>{doctorName}</strong></p>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === "upload" ? "active" : ""}`}
          onClick={() => setActiveTab("upload")}
        >
          📤 Upload & Diagnose
        </button>
        <button
          className={`tab-button ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          📋 History
        </button>
      </div>

      {activeTab === "upload" && (
        <div className="dashboard-content">
          <div className="upload-section">
            <div className="upload-area">
              <label htmlFor="file-input" className="file-label">
                <div className="upload-icon">📁</div>
                <p>Drag and drop your medical image or click to select</p>
                <small>Supported: JPEG, PNG, BMP</small>
              </label>
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input"
              />
            </div>

            {preview && (
              <div className="preview-section">
                <h3>Image Preview</h3>
                <img src={preview} alt="Preview" className="preview-image" />
                <button
                  className="upload-btn"
                  onClick={handleUpload}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Analyze Image"}
                </button>
              </div>
            )}
          </div>

          {error && <div className="error-message">{error}</div>}

          {result && (
            <div className="result-section">
              <h2>📊 Diagnosis Results</h2>
              <div className="result-card">
                <div className="result-item">
                  <label>Prediction:</label>
                  <span className="result-value">{result.prediction}</span>
                </div>
                <div className="result-item">
                  <label>Confidence:</label>
                  <span className="result-value">{result.confidence}%</span>
                </div>
              </div>

              <div className="result-actions">
                <button
                  className="action-btn generate-btn"
                  onClick={handleGenerateReport}
                >
                  📄 Generate PDF Report
                </button>
                <button
                  className="action-btn reset-btn"
                  onClick={handleReset}
                >
                  🔄 Analyze Another Image
                </button>
              </div>

              {reportGenerated && (
                <div className="success-message">
                  ✅ Report generated successfully! Check your downloads folder.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === "history" && <History />}
    </div>
  );
}

export default Dashboard;
