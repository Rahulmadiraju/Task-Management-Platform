import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { addComment, getComments, updateComment, deleteComment } from "../controllers/comment.controller";

const router = Router();
router.use(authenticate);

router.post("/", addComment);
router.get("/task/:taskId", getComments);
router.put("/:id", updateComment);
router.delete("/:id", deleteComment);

export default router;
