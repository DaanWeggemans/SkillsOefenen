import { login, register, validate } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import express from "express";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/validate", authMiddleware, validate);

export default router;