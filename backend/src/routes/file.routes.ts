import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { uploadFiles, handleUpload, downloadFile, deleteFile, getFilesByTask } from "../controllers/file.controller";

const router = Router();
router.use(authenticate);

router.post("/upload", uploadFiles, handleUpload);
router.get("/:id/download", downloadFile);
router.delete("/:id", deleteFile);
router.get("/task/:taskId", getFilesByTask);

export default router;
