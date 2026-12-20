
import { Router } from "express";
import jwt from "jsonwebtoken";

import {
  getTasks,
  getTaskById,
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  submitTask,
  getProgress,
} from "../controllers/codeSpaceController.js";

const router = Router();

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Барои истифодаи CodeSpace аввал ворид шавед",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (!decoded.id) {
      return res.status(401).json({
        success: false,
        message: "Маълумоти корбар дар токен ёфт нашуд",
      });
    }

    req.user = {
      ...decoded,
      id: String(decoded.id),
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Токен нодуруст ё муҳлаташ гузаштааст",
    });
  }
};

router.use(authenticate);

router.get("/tasks", getTasks);
router.get("/tasks/:id", getTaskById);
router.post("/tasks/:id/submit", submitTask);

router.post("/projects", createProject);
router.get("/projects", getProjects);
router.get("/projects/:id", getProjectById);
router.put("/projects/:id", updateProject);
router.delete("/projects/:id", deleteProject);

router.get("/progress", getProgress);

export default router;
