import React, { useState, useEffect } from "react";
import axios from "axios";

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
      <div>
        <div>Loading history...</div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
        <h2 style={{ color: '#333' }}>Diagnosis History</h2>
        <button onClick={handleRefresh} style={{
          padding: '8px 16px',
          backgroundColor: '#333',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Refresh
        </button>
      </div>

      {error && <div style={{ color: '#d93025', marginBottom: '15px', textAlign: 'center', padding: '10px', backgroundColor: '#fbe9e7', borderRadius: '4px' }}>{error}</div>}

      {history.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>No diagnosis history yet</p>
          <small>Upload and analyze medical images to build your history</small>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #eee' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Patient ID</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Prediction</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #eee', transition: 'background-color 0.2s' }}>
                  <td style={{ padding: '12px', color: '#555' }}>{new Date(item.date).toLocaleString()}</td>
                  <td style={{ padding: '12px', color: '#555' }}>{item.patient_id || "N/A"}</td>
                  <td style={{ padding: '12px', color: '#333', fontWeight: '500' }}>{item.prediction}</td>
                  <td style={{ padding: '12px', color: '#333' }}>{item.confidence}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default History;
