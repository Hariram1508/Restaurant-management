const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      required: true,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: String,
      required: true
    },
    time: {
      type: String,
      required: true
    },
    guests: {
      type: Number,
      required: true,
      min: 1,
      max: 20
    },
    tableNumber: {
      type: String,
      default: "Auto"
    },
    occasion: {
      type: String,
      default: "Casual Dining"
    },
    specialRequests: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Seated", "Completed", "Cancelled"],
      default: "Confirmed"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
