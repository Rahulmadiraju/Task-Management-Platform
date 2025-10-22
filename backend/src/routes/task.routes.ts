import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/task.controller";

const router = Router();
router.use(authenticate);

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
