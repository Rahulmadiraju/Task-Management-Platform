import React from "react";
import { Task } from "../types/types";

export default function TaskCard({ task, onSelect }: { task: Task; onSelect?: () => void }) {
  return (
    <div
      className="task-card"
      style={{ border: "1px solid #ccc", padding: 12, marginBottom: 8, borderRadius: 8, cursor: "pointer" }}
      onClick={onSelect}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontWeight: 600 }}>{task.title}</div>
          <div className="small">{task.priority} • {task.status}</div>
        </div>
        <div className="small">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due"}</div>
      </div>
    </div>
  );
}
