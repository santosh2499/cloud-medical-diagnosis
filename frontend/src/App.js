import React, { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [doctorName, setDoctorName] = useState("");

  const handleLogin = (username) => {
    setLoggedIn(true);
    setDoctorName(username);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setDoctorName("");
  };

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Dashboard doctorName={doctorName} onLogout={handleLogout} />
  );
}

export default App;
