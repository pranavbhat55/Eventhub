import express from "express";
import { 
  getEvents, 
  addEvent, 
  updateEvent, 
  deleteEvent 
} from "../controllers/eventController.js";

const router = express.Router();

router.get("/", getEvents);          // View all events
router.post("/add", addEvent);       // Add event
router.put("/update/:id", updateEvent); // Update event
router.delete("/delete/:id", deleteEvent); // Delete event

export default router;
