import React, { useState } from "react";
import TaskCard from "./TaskCard";
import { Task } from "../types/types";
import TaskDetails from "./TaskDetails";

export default function TaskList({ tasks, onTasksChange }: { tasks: Task[]; onTasksChange?: () => void }) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  return (
    <div>
      {selectedTask ? (
        <TaskDetails task={selectedTask} onClose={() => setSelectedTask(null)} onUpdated={onTasksChange} />
      ) : (
        <>
          {tasks.length === 0 ? (
            <div className="card">No tasks yet</div>
          ) : (
            tasks.map((t) => <TaskCard key={t.id} task={t} onSelect={() => setSelectedTask(t)} />)
          )}
        </>
      )}
    </div>
  );
}
