import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "doctor" && password === "1234") {
      setError("");
      onLogin(username);
    } else {
      setError("Invalid credentials. Use doctor / 1234");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🏥 Hospital Portal</h1>
          <p>Medical Diagnosis System</p>
        </div>

        <div className="login-form">
          <div className="form-group">
            <label htmlFor="username">Doctor Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="form-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button onClick={handleLogin} className="login-btn">
            Login
          </button>

          <div className="demo-credentials">
            <p>Demo Credentials:</p>
            <p>Username: <strong>doctor</strong></p>
            <p>Password: <strong>1234</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
