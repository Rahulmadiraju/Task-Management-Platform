import { Request, Response } from "express";
import prisma from "../prisma";
import multer from "multer";
import fs from "fs";
import path from "path";

// Ensure uploads directory exists
const UPLOAD_DIR = path.join(__dirname, "..", "..", "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

// Configure multer storage
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) =>
    cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`),
});


export const uploadFiles = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (_req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
      "text/plain",
      "application/zip",
    ];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only JPEG, PNG, PDF, TXT, and ZIP files are allowed"));
    }
    cb(null, true);
  },
}).array("files");

export async function handleUpload(req: Request, res: Response) {
  try {
    const files = req.files as Express.Multer.File[];
    const { taskId } = req.body;
    const uploadedById = req.user?.id;

    if (!uploadedById)
      return res.status(401).json({ ok: false, message: "Unauthorized" });
    if (!taskId)
      return res.status(400).json({ ok: false, message: "Task ID required" });
    if (!files?.length)
      return res
        .status(400)
        .json({ ok: false, message: "No files uploaded or invalid file type" });

    const createdFiles = await Promise.all(
      files.map((f) =>
        prisma.file.create({
          data: {
            fileName: f.originalname,
            filePath: `/uploads/${f.filename}`,
            mimeType: f.mimetype,
            size: f.size,
            taskId,
            uploadedById,
          },
        })
      )
    );

    res.json({ ok: true, files: createdFiles });
  } catch (err: any) {
    console.error("File upload error:", err);
    const message =
      err.message.includes("File too large") ?
        "File exceeds 10MB limit" :
        err.message.includes("Only") ?
        err.message :
        "Failed to upload file";
    res.status(400).json({ ok: false, message });
  }
}

export async function downloadFile(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const file = await prisma.file.findUnique({ where: { id } });
    if (!file)
      return res.status(404).json({ ok: false, message: "File not found" });

    const filePath = path.join(process.cwd(), file.filePath);
    if (!fs.existsSync(filePath))
      return res.status(404).json({ ok: false, message: "File missing on server" });

    res.download(filePath, file.fileName);
  } catch (err: any) {
    console.error("Download error:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}

export async function deleteFile(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const file = await prisma.file.findUnique({ where: { id } });
    if (!file)
      return res.status(404).json({ ok: false, message: "File not found" });

    try {
      fs.unlinkSync(path.join(process.cwd(), file.filePath));
    } catch (e) {
      console.warn("File already removed from disk:", e);
    }

    await prisma.file.delete({ where: { id } });
    res.json({ ok: true, message: "File deleted successfully" });
  } catch (err: any) {
    console.error("Delete error:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}

export async function getFilesByTask(req: Request, res: Response) {
  try {
    const { taskId } = req.params;
    const files = await prisma.file.findMany({ where: { taskId } });
    res.json({ ok: true, files });
  } catch (err: any) {
    console.error("Fetch files error:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}
