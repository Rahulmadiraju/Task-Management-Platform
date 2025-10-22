import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { createObjectCsvWriter } from "csv-writer";
import path from "path";

const prisma = new PrismaClient();

// Task overview
export async function overview(req: Request, res: Response) {
  try {
    const byStatus = await prisma.task.groupBy({ by: ["status"], _count: { status: true } });
    const byPriority = await prisma.task.groupBy({ by: ["priority"], _count: { priority: true } });
    const totalTasks = await prisma.task.count();
    const completedTasks = await prisma.task.count({ where: { status: "DONE" } });
    const pendingTasks = await prisma.task.count({ where: { status: { not: "DONE" } } });

    const since = new Date();
    since.setDate(since.getDate() - 13);
    const raw = await prisma.task.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true, status: true },
    });

    const trendsMap: Record<string, { created: number; completed: number }> = {};
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      trendsMap[d.toISOString().slice(0, 10)] = { created: 0, completed: 0 };
    }

    raw.forEach((t) => {
      const dateStr = t.createdAt.toISOString().slice(0, 10);
      trendsMap[dateStr].created += 1;
      if (t.status === "DONE") trendsMap[dateStr].completed += 1;
    });

    const trends = Object.keys(trendsMap)
      .sort()
      .map((date) => ({ date, ...trendsMap[date] }));

    res.json({ ok: true, totalTasks, completedTasks, pendingTasks, byStatus, byPriority, trends });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: "Failed to fetch overview" });
  }
}

// Metrics for a specific user
export async function userMetrics(req: Request, res: Response) {
  try {
    const { userId } = req.params;
    const total = await prisma.task.count({ where: { assigneeId: userId } });
    const completed = await prisma.task.count({ where: { assigneeId: userId, status: "DONE" } });
    res.json({ ok: true, metrics: { total, completed } });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ ok: false, message: "Failed to fetch user metrics" });
  }
}

// Task trends
export async function trends(req: Request, res: Response) {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 13);
    const raw = await prisma.task.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true, status: true },
    });

    const trendsMap: Record<string, { created: number; completed: number }> = {};
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      trendsMap[d.toISOString().slice(0, 10)] = { created: 0, completed: 0 };
    }

    raw.forEach((t) => {
      const dateStr = t.createdAt.toISOString().slice(0, 10);
      trendsMap[dateStr].created += 1;
      if (t.status === "DONE") trendsMap[dateStr].completed += 1;
    });

    const trends = Object.keys(trendsMap)
      .sort()
      .map((date) => ({ date, ...trendsMap[date] }));

    res.json({ ok: true, trends });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ ok: false, message: "Failed to fetch trends" });
  }
}

// Comment trends
export async function commentsTrends(req: Request, res: Response) {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 13);

    const raw = await prisma.comment.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true },
    });

    const trendsMap: Record<string, number> = {};
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      trendsMap[d.toISOString().slice(0, 10)] = 0;
    }

    raw.forEach((c) => {
      const dateStr = c.createdAt.toISOString().slice(0, 10);
      trendsMap[dateStr] += 1;
    });

    const trends = Object.keys(trendsMap)
      .sort()
      .map((date) => ({ date, count: trendsMap[date] }));

    res.json({ ok: true, trends });
  } catch (err: any) {
    console.error("Error fetching comments trends:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Export tasks CSV
export async function exportCSV(req: Request, res: Response) {
  try {
    const tasks = await prisma.task.findMany({ include: { creator: true, assignee: true } });
    const filename = `tasks_export_${Date.now()}.csv`;
    const filepath = path.join(process.cwd(), "uploads", filename);

    const csvWriter = createObjectCsvWriter({
      path: filepath,
      header: [
        { id: "id", title: "ID" },
        { id: "title", title: "Title" },
        { id: "status", title: "Status" },
        { id: "priority", title: "Priority" },
        { id: "dueDate", title: "Due Date" },
        { id: "creator", title: "Creator" },
        { id: "assignee", title: "Assignee" },
      ],
    });

    const records = tasks.map((t) => ({
      id: t.id,
      title: t.title,
      status: t.status,
      priority: t.priority,
      dueDate: t.dueDate ? t.dueDate.toISOString() : "",
      creator: t.creator?.email || "",
      assignee: t.assignee?.email || "",
    }));

    await csvWriter.writeRecords(records);
    res.download(filepath, filename);
  } catch (err: any) {
    console.error("Error exporting CSV:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}
