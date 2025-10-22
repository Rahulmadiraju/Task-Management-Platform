import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import client from "../api/apiClient";
import CommentList from "../components/CommentList";
import FileUploader from "../components/FileUploader";

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<any>({});

  const fetch = () =>
    client.get(`/tasks/${id}`).then((r) => {
      setTask(r.data.task);
      setForm(r.data.task);
    });

  useEffect(() => { fetch(); }, [id]);

  const handleUpdate = async () => {
    await client.patch(`/tasks/${id}`, form);
    setIsEditing(false);
    fetch();
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    await client.delete(`/tasks/${id}`);
    navigate("/tasks");
  };

  if (!task) return <div className="container card">Loading...</div>;

  return (
    <div className="container">
      <div className="header">
        <h2>{task.title}</h2>
        <button onClick={() => setIsEditing(!isEditing)} className="btn">
          {isEditing ? "Cancel" : "Edit"}
        </button>
        <button onClick={handleDelete} className="btn red">Delete</button>
      </div>

      <div className="grid">
        <div>
          <div className="card">
            {isEditing ? (
              <>
                <label>Title</label>
                <input
                  value={form.title || ""}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <label>Description</label>
                <textarea
                  value={form.description || ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                <label>Status</label>
                <select
                  value={form.status || "TODO"}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
                <label>Priority</label>
                <select
                  value={form.priority || "MEDIUM"}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                </select>
                <label>Due Date</label>
                <input
                  type="date"
                  value={form.dueDate ? form.dueDate.slice(0, 10) : ""}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                />
                <button onClick={handleUpdate} className="btn green">Save</button>
              </>
            ) : (
              <>
                <div className="small">Description</div>
                <div>{task.description}</div>
              </>
            )}
          </div>

          <CommentList taskId={task.id} />
          <div style={{ marginTop: "1rem" }}>
            <FileUploader taskId={task.id} onUploaded={fetch} />
            {task.files?.map((f: any) => (
              <div key={f.id}>
                <a href={`http://localhost:4000/api/files/${f.id}/download`} target="_blank">
                  {f.filename}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="card">
            <h4>Details</h4>
            <div>Status: {task.status}</div>
            <div>Priority: {task.priority}</div>
            <div>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
