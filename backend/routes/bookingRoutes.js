const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking
} = require("../controllers/bookingController");
const { protect, optionalAuth, adminOnly } = require("../middleware/authMiddleware");

router.post("/", optionalAuth, createBooking);
router.get("/my", protect, getMyBookings);
router.get("/", protect, adminOnly, getAllBookings);
router.put("/:id/status", protect, adminOnly, updateBookingStatus);
router.delete("/:id", protect, deleteBooking);

module.exports = router;
