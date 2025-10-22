import React, { useEffect, useState } from "react";
import client from "../api/apiClient";
import TaskList from "../components/TaskList";
import TaskEditor from "../components/TaskEditor";

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const fetchTasks = () => client.get("/tasks").then((r) => setTasks(r.data.tasks || []));

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div className="container">
      <div className="header"><h2>Tasks</h2></div>
      <div className="grid">
        <div>
          <TaskEditor onSaved={fetchTasks} />
          <div className="card" style={{ marginTop: "1rem" }}>
            <h4>All tasks</h4>
            <TaskList tasks={tasks} onTasksChange={fetchTasks} />
          </div>
        </div>
        <div>
          <div className="card">
            <h4>Filters</h4>
            <div className="note">(Not implemented: small placeholder for filters)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
