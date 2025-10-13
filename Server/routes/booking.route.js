import express from "express";
import { getUserBookings } from "../controllers/booking.controller.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/user/:userId", verifyToken, getUserBookings);

export default router;
