import React, { useState } from "react";
import client from "../api/apiClient";

export default function AuthForm({ mode = "login", onAuth }: { mode?: "login" | "register"; onAuth?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const url = mode === "login" ? "/auth/login" : "/auth/register";
      const payload: any = { email, password };
      if (mode === "register") payload.name = name;
      const res = await client.post(url, payload);
      localStorage.setItem("accessToken", res.data.accessToken);
      onAuth?.();
    } catch (err: any) {
      setErr(err?.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h3>{mode === "login" ? "Login" : "Register"}</h3>
      {mode === "register" && (
        <>
          <label className="small">Name</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
        </>
      )}
      <label className="small">Email</label>
      <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label className="small">Password</label>
      <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      {err && <div style={{ color: "red" }}>{err}</div>}
      <button className="button" type="submit" disabled={loading}>{loading ? "..." : "Submit"}</button>

      {mode === "login" ? (
        <p style={{ marginTop: 12, fontSize: 14 }}>
          Don't have an account? <a href="/register">Register here</a>
        </p>
      ) : (
        <p style={{ marginTop: 12, fontSize: 14 }}>
          Already have an account? <a href="/">Login here</a>
        </p>
      )}
    </form>
  );
}
