import mongoose from "mongoose";

const bookingSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },

    /* 🚗 Booking Details */
    carType: String,
    pickUp: String,
    dropOff: String,

    pickTime: { type: Date },
    dropTime: { type: Date },

    totalDays: Number,      // ✅ for summary
    totalPrice: Number,     // ✅ for payment display

    /* 👤 Customer Details */
    name: String,
    lastName: String,
    phone: String,
    age: String,
    email: String,
    address: String,
    city: String,
    zipcode: String,

    /* 💳 Dummy Payment Status */
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Paid", // Because payment is fake
    },

    /* 📅 Booking Status */
    status: {
      type: String,
      enum: ["Upcoming", "Ongoing", "Completed", "Cancelled"],
      default: "Upcoming",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
