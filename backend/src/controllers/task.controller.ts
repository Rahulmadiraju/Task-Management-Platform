import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Create a new task
export async function createTask(req: Request, res: Response) {
  try {
    const { title, description, assigneeId, dueDate } = req.body;
    const creatorId = req.user?.id;

    if (!creatorId) return res.status(401).json({ ok: false, message: "Unauthorized" });
    if (!title) return res.status(400).json({ ok: false, message: "Title required" });

    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        dueDate: dueDate ? new Date(dueDate) : null,
        creatorId,
        assigneeId: assigneeId || null,
      },
      include: {
        assignee: { select: { id: true, name: true } },
      },
    });

    res.json({ ok: true, task: newTask });
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ ok: false, message: "Failed to create task" });
  }
}

// Get all tasks for logged-in user
export async function getTasks(req: Request, res: Response) {
  try {
    const creatorId = req.user?.id;
    if (!creatorId) return res.status(401).json({ ok: false, message: "Unauthorized" });

    const tasks = await prisma.task.findMany({
      where: {
        creatorId,
        deleted: false,
      },
      include: {
        files: true,
        comments: {
          include: {
            
            user: {
              select: { id: true, name: true },
            },
          },
        },
        assignee: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ ok: true, tasks });
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ ok: false, message: "Failed to fetch tasks" });
  }
}

//  Update a task
export async function updateTask(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { title, description, assigneeId, status, dueDate } = req.body;
    const creatorId = req.user?.id;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task || task.creatorId !== creatorId) {
      return res.status(403).json({ ok: false, message: "Not allowed" });
    }

    const updated = await prisma.task.update({
      where: { id },
      data: {
        title,
        description,
        status,
        dueDate: dueDate ? new Date(dueDate) : null,
        assigneeId: assigneeId || null,
      },
    });

    res.json({ ok: true, task: updated });
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ ok: false, message: "Failed to update task" });
  }
}

//  Delete a task
export async function deleteTask(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const creatorId = req.user?.id;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task || task.creatorId !== creatorId) {
      return res.status(403).json({ ok: false, message: "Not allowed" });
    }

    await prisma.task.update({
      where: { id },
      data: { deleted: true },
    });

    res.json({ ok: true });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ ok: false, message: "Failed to delete task" });
  }
}
