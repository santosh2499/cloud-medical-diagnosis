import React, { useState } from "react";
import axios from "axios";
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
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        marginBottom: '20px'
      }}>
        <div>
          <h1 style={{ fontSize: '24px', color: '#333' }}>Medical Diagnosis Portal</h1>
          <p style={{ color: '#666' }}>Doctor: <strong>{doctorName}</strong></p>
        </div>
        <button onClick={onLogout} style={{
          padding: '8px 16px',
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => setActiveTab("upload")}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === "upload" ? '#333' : '#ddd',
            color: activeTab === "upload" ? '#fff' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Upload & Diagnose
        </button>
        <button
          onClick={() => setActiveTab("history")}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === "history" ? '#333' : '#ddd',
            color: activeTab === "history" ? '#fff' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          History
        </button>
      </div>

      {activeTab === "upload" && (
        <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <div style={{ textAlign: 'center', border: '2px dashed #ddd', padding: '40px', borderRadius: '8px' }}>
            <div>
              <label htmlFor="file-input" style={{ cursor: 'pointer' }}>
                <p style={{ fontSize: '18px', marginBottom: '10px' }}>Select medical image to upload</p>
                <small style={{ color: '#888' }}>Supported: JPEG, PNG, BMP</small>
              </label>
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'block', margin: '20px auto' }}
              />
            </div>

            {preview && (
              <div style={{ marginTop: '20px' }}>
                <h3 style={{ marginBottom: '15px' }}>Image Preview</h3>
                <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '4px', border: '1px solid #eee' }} />
                <br />
                <button
                  onClick={handleUpload}
                  disabled={loading}
                  style={{
                    marginTop: '20px',
                    padding: '12px 24px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  {loading ? "Processing..." : "Analyze Image"}
                </button>
              </div>
            )}
          </div>
          
          {error && <div style={{ color: '#d93025', marginTop: '20px', textAlign: 'center', padding: '10px', backgroundColor: '#fbe9e7', borderRadius: '4px' }}>{error}</div>}

          {result && (
            <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
              <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Diagnosis Results</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px' }}>
                  <label style={{ color: '#666', fontSize: '14px' }}>Prediction</label>
                  <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{result.prediction}</p>
                </div>
                <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px' }}>
                  <label style={{ color: '#666', fontSize: '14px' }}>Confidence</label>
                  <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{result.confidence}%</p>
                </div>
              </div>

              <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
                <button
                  onClick={handleGenerateReport}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: '#2196F3',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Generate PDF Report
                </button>
                <button
                  onClick={handleReset}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: '#fff',
                    color: '#333',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Analyze Another Image
                </button>
              </div>

              {reportGenerated && (
                <div style={{ color: '#2e7d32', marginTop: '15px', textAlign: 'center', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
                  Report generated successfully! Check your downloads folder.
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
