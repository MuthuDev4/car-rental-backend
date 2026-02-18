import Booking from "../models/Booking.js";

/* ================= CREATE BOOKING ================= */
// @desc Create booking after payment
// @route POST /api/bookings
// @access Private
export const createBooking = async (req, res) => {
  try {
    const {
      carType,
      pickUp,
      dropOff,
      pickTime,
      dropTime,
      totalDays,
      totalPrice,
      name,
      lastName,
      phone,
      age,
      email,
      address,
      city,
      zipcode,
      paymentStatus
    } = req.body;

    const startDate = new Date(pickTime);
    const endDate = new Date(dropTime);
    const today = new Date();

    let status = "Upcoming";
    if (today >= startDate && today <= endDate) status = "Ongoing";
    else if (today > endDate) status = "Completed";

    const booking = new Booking({
      user: req.user._id,
      carType,
      pickUp,
      dropOff,
      pickTime: startDate,
      dropTime: endDate,
      totalDays,          // ✅ Save duration
      totalPrice,         // ✅ Save price
      name,
      lastName,
      phone,
      age,
      email,
      address,
      city,
      zipcode,
      paymentStatus, // 💳 Dummy payment success
      status,
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Booking failed" });
  }
};


/* ================= GET MY BOOKINGS ================= */
// @desc Get my bookings
// @route GET /api/bookings/my
// @access Private
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};


/* ================= CANCEL BOOKING ================= */
// @desc Cancel booking
// @route PUT /api/bookings/:id/cancel
// @access Private
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    if (booking.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    booking.status = "Cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled" });

  } catch (error) {
    res.status(500).json({ message: "Cancel failed" });
  }
};


/* ================= ADMIN: GET ALL BOOKINGS ================= */
// @desc Get all bookings (Admin)
// @route GET /api/admin/bookings
// @access Admin
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(bookings);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
