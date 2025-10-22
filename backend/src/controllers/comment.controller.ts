import { Request, Response } from "express";
import prisma from "../prisma";
import { z } from "zod";

// Validation schema
const commentSchema = z.object({
  taskId: z.string().min(1, "Task ID is required"),
  content: z.string().min(1, "Content cannot be empty"),
});

export async function addComment(req: Request, res: Response) {
  try {
    const parsed = commentSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ ok: false, errors: parsed.error.errors });

    const { taskId, content } = parsed.data;
    const userId = req.user?.id;
    if (!userId)
      return res.status(401).json({ ok: false, message: "Unauthorized" });

    // Prisma v5 requires connect for relations
    const comment = await prisma.comment.create({
      data: {
        content,
        task: { connect: { id: taskId } },
        user: { connect: { id: userId } }, 
      },
      include: { user: { select: { id: true, name: true } } }, 
    });

    res.status(201).json({ ok: true, comment });
  } catch (err: any) {
    console.error("Error adding comment:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}

export async function getComments(req: Request, res: Response) {
  try {
    const { taskId } = req.params;

    const comments = await prisma.comment.findMany({
      where: { taskId }, 
      include: { user: { select: { id: true, name: true } } }, 
      orderBy: { createdAt: "asc" },
    });

    res.json({ ok: true, comments });
  } catch (err: any) {
    console.error("Error fetching comments:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}

export async function updateComment(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user?.id;
    if (!userId)
      return res.status(401).json({ ok: false, message: "Unauthorized" });
    if (!content?.trim())
      return res.status(400).json({ ok: false, message: "Content cannot be empty" });

    const existing = await prisma.comment.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ ok: false, message: "Comment not found" });
    if (existing.userId !== userId)
      return res.status(403).json({ ok: false, message: "Forbidden" });

    const updated = await prisma.comment.update({
      where: { id },
      data: { content },
      include: { user: { select: { id: true, name: true } } }, // include user
    });

    res.json({ ok: true, comment: updated });
  } catch (err: any) {
    console.error("Error updating comment:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}

export async function deleteComment(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    if (!userId)
      return res.status(401).json({ ok: false, message: "Unauthorized" });

    const existing = await prisma.comment.findUnique({ where: { id } });
    if (!existing)
      return res.status(404).json({ ok: false, message: "Comment not found" });
    if (existing.userId !== userId)
      return res.status(403).json({ ok: false, message: "Forbidden" });

    await prisma.comment.delete({ where: { id } });
    res.json({ ok: true, message: "Comment deleted successfully" });
  } catch (err: any) {
    console.error("Error deleting comment:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}
