const Booking = require("../models/Booking");
const { isConnected } = require("../config/db");
const { mockBookings } = require("../services/mockData");

let offlineBookings = [...mockBookings];

const ALLOWED_STATUSES = ["Pending", "Confirmed", "Seated", "Completed", "Cancelled"];

const generateBookingCode = () => {
  const num = Math.floor(100 + Math.random() * 900);
  return `TBL-${num}`;
};

/* Create Booking (Guest or Authenticated) */
exports.createBooking = async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, occasion, specialRequests } = req.body;

    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({
        message: "Please fill all required booking fields"
      });
    }

    // Prevent booking in the past
    const today = new Date().toISOString().split("T")[0];
    if (date < today) {
      return res.status(400).json({
        message: "Cannot book a table for a past date"
      });
    }

    const numericGuests = Number(guests);
    if (Number.isNaN(numericGuests) || numericGuests < 1 || numericGuests > 20) {
      return res.status(400).json({
        message: "Guests must be between 1 and 20"
      });
    }

    const tableNum = `T-${String(Math.floor(1 + Math.random() * 12)).padStart(2, "0")}`;

    const payload = {
      bookingCode: generateBookingCode(),
      user: req.user ? req.user.id : null,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      date,
      time,
      guests: numericGuests,
      tableNumber: tableNum,
      occasion: occasion || "Casual Dining",
      specialRequests: specialRequests ? specialRequests.trim() : "",
      status: "Confirmed"
    };

    let booking;
    if (isConnected()) {
      booking = await Booking.create(payload);
    } else {
      booking = {
        _id: `bk-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString()
      };
      offlineBookings.unshift(booking);
    }

    res.status(201).json({
      message: "Table booked successfully",
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to book table" });
  }
};

/* Get Logged-in User's Bookings */
exports.getMyBookings = async (req, res) => {
  try {
    let bookings;
    if (isConnected()) {
      bookings = await Booking.find({
        $or: [{ user: req.user.id }, { email: req.user.email }]
      }).sort({ date: -1, createdAt: -1 });
    } else {
      bookings = offlineBookings
        .filter(
          (b) =>
            (b.user && String(b.user) === String(req.user.id)) ||
            (req.user.email && b.email === req.user.email.toLowerCase())
        )
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch bookings" });
  }
};

/* Get All Bookings (Admin) */
exports.getAllBookings = async (req, res) => {
  try {
    let bookings;
    if (isConnected()) {
      bookings = await Booking.find().sort({ date: -1, createdAt: -1 });
    } else {
      bookings = [...offlineBookings].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch bookings" });
  }
};

/* Update Booking Status or Table (Admin) */
exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, tableNumber } = req.body;

    if (status && !ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}`
      });
    }

    const updates = {};
    if (status) updates.status = status;
    if (tableNumber) updates.tableNumber = tableNumber;

    let booking;
    if (isConnected()) {
      booking = await Booking.findByIdAndUpdate(id, updates, { new: true });
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
    } else {
      const idx = offlineBookings.findIndex((b) => String(b._id) === String(id));
      if (idx === -1) {
        return res.status(404).json({ message: "Booking not found" });
      }
      offlineBookings[idx] = { ...offlineBookings[idx], ...updates };
      booking = offlineBookings[idx];
    }

    res.status(200).json({
      message: "Booking updated",
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update booking" });
  }
};

/* Cancel / Delete Booking (Owner or Admin) */
exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (isConnected()) {
      const booking = await Booking.findById(id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      const isOwner =
        (booking.user && String(booking.user) === String(req.user.id)) ||
        booking.email === req.user.email;
      if (!isOwner && req.user.role !== "admin") {
        return res.status(403).json({ message: "Not authorized to cancel this booking" });
      }
      await Booking.findByIdAndDelete(id);
    } else {
      const idx = offlineBookings.findIndex((b) => String(b._id) === String(id));
      if (idx === -1) {
        return res.status(404).json({ message: "Booking not found" });
      }
      const booking = offlineBookings[idx];
      const isOwner =
        (booking.user && String(booking.user) === String(req.user.id)) ||
        booking.email === req.user.email;
      if (!isOwner && req.user.role !== "admin") {
        return res.status(403).json({ message: "Not authorized to cancel this booking" });
      }
      offlineBookings.splice(idx, 1);
    }

    res.status(200).json({ message: "Booking cancelled" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to cancel booking" });
  }
};
