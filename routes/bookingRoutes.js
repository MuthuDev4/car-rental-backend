import express from "express";
import {
  createBooking,
  getMyBookings,
  cancelBooking,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ================= CREATE BOOKING AFTER PAYMENT ================= */
router.post("/", protect, createBooking);

/* ================= USER BOOKINGS ================= */
router.get("/my", protect, getMyBookings);

/* ================= CANCEL BOOKING ================= */
router.put("/:id/cancel", protect, cancelBooking);

export default router;
