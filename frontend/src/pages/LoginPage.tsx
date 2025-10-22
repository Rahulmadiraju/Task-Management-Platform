import React from "react";
import AuthForm from "../components/AuthForm";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const nav = useNavigate();
  return (
    <div className="container">
      <div className="header"><h2>Task Manager</h2></div>
      <AuthForm mode="login" onAuth={() => nav("/dashboard")} />
      <div className="note">Test users: admin@example.com, user@example.com (password: password123)</div>
    </div>
  );
}
