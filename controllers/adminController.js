import Booking from "../models/Booking.js";
import Contact from "../models/Contact.js";
import User from "../models/User.js";


// GET all bookings
export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find().populate("user", "name email");
  res.json(bookings);
};


// GET all contact messages
export const getAllContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
};


// GET all users
export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};


// UPDATE booking status
export const updateBookingStatus = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return res.status(404).json({ message: "Booking not found" });

  booking.status = req.body.status;
  await booking.save();

  res.json({ message: "Status updated", booking });
};
