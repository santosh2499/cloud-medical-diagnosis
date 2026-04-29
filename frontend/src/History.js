import React, { useState, useEffect } from "react";
import axios from "axios";
import "./History.css";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "http://127.0.0.1:5000/history",
        {
          headers: {
            Authorization: "demo-token",
          },
        }
      );
      setHistory(response.data.history || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch history");
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchHistory();
  };

  if (loading) {
    return (
      <div className="history-container">
        <div className="loading">Loading history...</div>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h2>📋 Diagnosis History</h2>
        <button className="refresh-btn" onClick={handleRefresh}>
          🔄 Refresh
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {history.length === 0 ? (
        <div className="empty-state">
          <p>📭 No diagnosis history yet</p>
          <small>Upload and analyze medical images to build your history</small>
        </div>
      ) : (
        <div className="history-table">
          <div className="table-header">
            <div className="col-date">Date</div>
            <div className="col-patient">Patient ID</div>
            <div className="col-prediction">Prediction</div>
            <div className="col-confidence">Confidence</div>
          </div>
          {history.map((item, index) => (
            <div key={index} className="table-row">
              <div className="col-date">
                {new Date(item.date).toLocaleString()}
              </div>
              <div className="col-patient">{item.patient_id || "N/A"}</div>
              <div className="col-prediction">{item.prediction}</div>
              <div className="col-confidence">{item.confidence}%</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
