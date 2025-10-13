import express from "express";

import { verifyToken } from "../middleware/auth-middleware.js";
import { getUserProfile } from "../controllers/userprofile.controller.js";

const router = express.Router();

// Only logged-in user can access their profile
router.get("/", verifyToken, getUserProfile);

export default router;
