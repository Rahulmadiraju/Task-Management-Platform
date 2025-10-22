import React, { useState } from "react";
import client from "../api/apiClient";

export default function TaskEditor({ onSaved }: { onSaved?: () => void }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  async function save() {
    setLoading(true);
    try {
      await client.post("/tasks", { title, description: desc });
      setTitle(""); setDesc("");
      onSaved?.();
    } catch (err) {
      alert("Failed to create");
    } finally { setLoading(false); }
  }

  return (
    <div className="card">
      <h4>Create Task</h4>
      <label className="small">Title</label>
      <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
      <label className="small">Description</label>
      <textarea className="input" value={desc} onChange={(e) => setDesc(e.target.value)} />
      <button className="button" onClick={save} disabled={loading || !title}>{loading ? "..." : "Create"}</button>
    </div>
  );
}
