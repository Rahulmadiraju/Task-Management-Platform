import React, { useEffect, useState } from "react";
import client from "../api/apiClient";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip);

interface Trend {
  date: string;
  count: number;
}

export default function Charts() {
  const [trend, setTrend] = useState<Trend[]>([]);

  useEffect(() => {
    client.get("/analytics/comments-trends").then((res) => {
      if (res.data.ok) setTrend(res.data.trends);
    });
  }, []);

  const labels = trend.map((t) => t.date);
  const data = {
    labels,
    datasets: [
      {
        label: "Comments",
        data: trend.map((t) => t.count),
        fill: false,
        borderColor: "#8884d8",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="card">
      <h4>Comments Trends (last 14 days)</h4>
      <Line data={data} />
    </div>
  );
}
