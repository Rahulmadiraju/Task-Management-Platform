import React, { useEffect, useState } from "react";
import client from "../api/apiClient";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line, CartesianGrid } from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await client.get("/analytics/overview");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    }
    fetchStats();
  }, []);

  if (!stats) return <div className="container"><h2>Loading dashboard...</h2></div>;

  // Prepare data safely using optional chaining and default empty arrays
  const statusData = stats?.byStatus?.map((item: any) => ({
    status: item.status,
    count: item._count?.status || 0
  })) || [];

  const priorityData = stats?.byPriority?.map((item: any) => ({
    priority: item.priority,
    count: item._count?.priority || 0
  })) || [];

  const trendsData = stats?.trends?.map((item: any) => ({
    date: item.date,
    tasksCreated: item.tasksCreated || 0,
    tasksCompleted: item.tasksCompleted || 0
  })) || [];

  // Determine Y-axis max values for proper scaling
  const statusMax = statusData.length ? Math.max(...statusData.map(d => d.count)) + 1 : 1;
  const priorityMax = priorityData.length ? Math.max(...priorityData.map(d => d.count)) + 1 : 1;

  return (
    <div className="container">
      <div className="header"><h2>Dashboard</h2></div>

      <div className="grid">
        {/* Left column */}
        <div>
          <div className="card">
            <h4>Overview</h4>
            <div>
              <strong>Total Tasks:</strong> {stats.totalTasks || 0}<br/>
              <strong>Completed:</strong> {stats.completedTasks || 0}<br/>
              <strong>Pending:</strong> {stats.pendingTasks || 0}
            </div>
          </div>

          <div className="card">
            <h4>Tasks by Status</h4>
            {statusData.length ? (
              <BarChart width={400} height={250} data={statusData}>
                <XAxis dataKey="status" />
                <YAxis domain={[0, statusMax]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            ) : (
              <div>No tasks available yet.</div>
            )}
          </div>

          <div className="card">
            <h4>Tasks by Priority</h4>
            {priorityData.length ? (
              <BarChart width={400} height={250} data={priorityData}>
                <XAxis dataKey="priority" />
                <YAxis domain={[0, priorityMax]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#82ca9d" />
              </BarChart>
            ) : (
              <div>No tasks available yet.</div>
            )}
          </div>

          <div className="card">
            <h4>Trends (last 14 days)</h4>
            {trendsData.length ? (
              <LineChart width={400} height={250} data={trendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="tasksCreated" stroke="#8884d8" />
                <Line type="monotone" dataKey="tasksCompleted" stroke="#82ca9d" />
              </LineChart>
            ) : (
              <div>No trends data available yet.</div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div>
          <div className="card">
            <h4>Quick actions</h4>
            <div className="note">Create tasks, view analytics, and manage your profile.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
