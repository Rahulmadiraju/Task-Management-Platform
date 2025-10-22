import React from "react";

export default function ProfilePage() {
  const raw = localStorage.getItem("accessToken");
  return (
    <div className="container">
      <div className="header"><h2>Profile</h2></div>
      <div className="card">
        <div className="small">Note: profile information is fetched from /auth/me. This is a placeholder.</div>
        <pre>{raw ? raw.slice(0, 80) + "..." : "Not logged in"}</pre>
      </div>
    </div>
  );
}
