import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  joinEvent
} from "../controllers/event.controller.js";

import {verifyToken } from "../middleware/auth-middleware.js";


const router = express.Router();

// ✅ Public Routes (anyone can view)
router.get("/all", getAllEvents);
router.get("/:id", getEventById);

// ✅ Protected Routes (only logged-in users can access)
router.post("/create", verifyToken,  createEvent);
router.put("/:id", verifyToken,  updateEvent);
router.delete("/:id", verifyToken,  deleteEvent);
router.post("/join/:id", verifyToken, joinEvent);


export default router;
