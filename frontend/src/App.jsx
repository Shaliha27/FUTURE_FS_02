import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [admin, setAdmin] = useState(null);

const handleLogout = () => {
  localStorage.removeItem("token");
  setAdmin(null);
}; 
  if (!admin) {
    return <Login onLogin={setAdmin} />;
  }

  return <Dashboard admin={admin} onLogout={handleLogout} />;
}

export default App;