import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  joinEvent
} from "../controllers/event.controller.js";
import upload from "../middleware/upload.js";
import {verifyToken } from "../middleware/auth-middleware.js";


const router = express.Router();


router.get("/all", getAllEvents);
router.get("/:id", getEventById);


router.post("/create", verifyToken, upload.single("image"), createEvent);
router.put("/:id", verifyToken,  updateEvent);
router.delete("/:id", verifyToken,  deleteEvent);
router.post("/join/:id", verifyToken, joinEvent);


export default router;
