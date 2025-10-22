import React from "react";
import AuthForm from "../components/AuthForm";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const nav = useNavigate();
  return (
    <div className="container">
      <AuthForm mode="register" onAuth={() => nav("/dashboard")} />
    </div>
  );
}
