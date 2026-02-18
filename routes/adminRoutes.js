import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { getAllBookings } from "../controllers/bookingController.js";
import { getAllContacts } from "../controllers/contactController.js";

const router = express.Router();

// Admin routes
router.get("/bookings", protect, admin, getAllBookings);
router.get("/contacts", protect, admin, getAllContacts);

export default router;
