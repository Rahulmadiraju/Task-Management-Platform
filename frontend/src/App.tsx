import React, { useContext } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import TasksPage from "./pages/TasksPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import ProfilePage from "./pages/ProfilePage";
import AnalyticsPage from "./pages/AnalyticsPage";
import { ThemeContext } from "./context/ThemeContext";

export default function App() {
  const nav = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);

  function logout() {
    localStorage.removeItem("accessToken");
    nav("/");
  }

  return (
    <>
      <div style={{ background: "var(--bg)", color: "var(--text)", padding: "0.5rem 1rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><Link to="/" style={{ color: "var(--text)", textDecoration: "none" }}><b>TaskMgmt</b></Link></div>
          <div style={{ display: "flex", gap: 12 }}>
            <Link to="/dashboard" style={{ color: "var(--text)" }}>Dashboard</Link>
            <Link to="/tasks" style={{ color: "var(--text)" }}>Tasks</Link>
            <Link to="/analytics" style={{ color: "var(--text)" }}>Analytics</Link>
            <Link to="/profile" style={{ color: "var(--text)" }}>Profile</Link>
            <button onClick={toggleTheme} style={{ background: "transparent", border: "1px solid var(--text)", color: "var(--text)", padding: "4px 8px", borderRadius: 6 }}>
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
            <button onClick={logout} style={{ background: "transparent", border: "1px solid var(--text)", color: "var(--text)", padding: "4px 8px", borderRadius: 6 }}>
              Logout
            </button>
          </div>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
      </Routes>
    </>
  );
}
