import React, { useState, useEffect } from "react";
import { Task } from "../types/types";
import client from "../api/apiClient";
import CommentList from "./CommentList";
import FileUploader from "./FileUploader";

export default function TaskDetails({ task, onClose, onUpdated }: { task: Task; onClose: () => void; onUpdated?: () => void }) {
  const [files, setFiles] = useState<any[]>([]);

  useEffect(() => { fetchFiles(); }, [task.id]);

  async function fetchFiles() {
    try {
      const res = await client.get(`/files/task/${task.id}`);
      setFiles(res.data.files || []);
    } catch (err) {
      console.error("Failed to fetch files", err);
    }
  }

  async function deleteTask() {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      await client.delete(`/tasks/${task.id}`);
      onUpdated?.();
      onClose();
    } catch (err) {
      alert("Failed to delete task");
    }
  }

  return (
    <div className="card" style={{ padding: 16 }}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <div className="small">{task.priority} • {task.status}</div>
      <div className="small">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due"}</div>

      <button className="button" onClick={deleteTask} style={{ marginTop: 8 }}>Delete Task</button>
      <button className="button" onClick={onClose} style={{ marginLeft: 8 }}>Close</button>

      <h5 style={{ marginTop: 16 }}>Files</h5>
      <FileUploader taskId={task.id} onUploaded={fetchFiles} />
      <ul>
        {files.map(f => (
          <li key={f.id}>
            <a href={`http://localhost:4000${f.filePath}`} download>{f.fileName}</a>
          </li>
        ))}
      </ul>

      <h5 style={{ marginTop: 16 }}>Comments</h5>
      <CommentList taskId={task.id} />
    </div>
  );
}
