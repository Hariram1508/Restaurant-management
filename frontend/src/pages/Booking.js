import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import API from "../Services/api";
import { useApp } from "../context/AppContext";

const TIME_SLOTS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30"
];

const OCCASIONS = [
  "Casual Dining",
  "Family Dinner",
  "Birthday",
  "Anniversary",
  "Business Meeting"
];

function Booking() {
  const { user, showToast } = useApp();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    date: today,
    time: "19:30",
    guests: "2",
    occasion: "Casual Dining",
    specialRequests: ""
  });

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingList, setLoadingList] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const fetchMyBookings = useCallback(async () => {
    if (!user) {
      setBookings([]);
      return;
    }
    try {
      setLoadingList(true);
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    } catch {
      setBookings([]);
    } finally {
      setLoadingList(false);
    }
  }, [user]);

  useEffect(() => {
    fetchMyBookings();
  }, [fetchMyBookings]);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || ""
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      showToast("Please fill all required fields", "error");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/bookings", {
        ...form,
        guests: Number(form.guests)
      });

      const created = res.data.booking;
      setConfirmed(created);
      setBookings((prev) => [created, ...prev]);
      showToast(`Table confirmed! Code: ${created.bookingCode}`, "success");
      setForm((prev) => ({ ...prev, specialRequests: "" }));
    } catch (err) {
      showToast(err.response?.data?.message || "Booking failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    try {
      await API.delete(`/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      showToast("Booking cancelled", "info");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not cancel booking", "error");
    }
  };

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <span className="section-eyebrow">Reservations</span>
          <h1>Book a Table</h1>
          <p className="muted">
            Reserve your preferred time slot with instant table confirmation.
          </p>
        </div>
      </div>

      <div className="two-col-layout">
        {/* Form Card */}
        <div className="panel">
          <h2>Reservation Details</h2>

          {confirmed && (
            <div className="confirmation-card">
              <div className="conf-icon">✓</div>
              <div>
                <strong>Table Reserved — {confirmed.bookingCode}</strong>
                <p>
                  {confirmed.guests} Guests • {confirmed.date} at {confirmed.time} • Table{" "}
                  {confirmed.tableNumber}
                </p>
              </div>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setConfirmed(null)}
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  required
                />
              </div>
              <div className="form-group">
                <label>Guests *</label>
                <select name="guests" value={form.guests} onChange={handleChange}>
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((g) => (
                    <option key={g} value={g}>
                      {g} {g === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  min={today}
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Occasion</label>
                <select name="occasion" value={form.occasion} onChange={handleChange}>
                  {OCCASIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Preferred Time Slot *</label>
              <div className="slot-grid">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-btn ${form.time === slot ? "active" : ""}`}
                    onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Special Requests (Optional)</label>
              <textarea
                name="specialRequests"
                rows="3"
                value={form.specialRequests}
                onChange={handleChange}
                placeholder="Window seat, baby chair, birthday cake..."
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? "Confirming..." : "Confirm Table Reservation"}
            </button>
          </form>
        </div>

        {/* Bookings History */}
        <div className="panel">
          <h2>Your Reservations</h2>

          {!user ? (
            <div className="empty-inline">
              <p>Sign in to view and manage your saved reservations anytime.</p>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Sign In →
              </Link>
            </div>
          ) : loadingList ? (
            <p className="muted">Loading reservations...</p>
          ) : bookings.length === 0 ? (
            <div className="empty-inline">
              <p>You have no upcoming reservations yet.</p>
            </div>
          ) : (
            <div className="list-stack">
              {bookings.map((bk) => (
                <div key={bk._id} className="info-card">
                  <div className="info-card-head">
                    <div>
                      <strong>{bk.bookingCode}</strong>
                      <span className="muted-sm">Table {bk.tableNumber || "Auto"}</span>
                    </div>
                    <span className={`status-badge status-${bk.status.toLowerCase()}`}>
                      {bk.status}
                    </span>
                  </div>
                  <div className="info-card-body">
                    <p>
                      <strong>{bk.date}</strong> at <strong>{bk.time}</strong> • {bk.guests}{" "}
                      {bk.guests === 1 ? "Guest" : "Guests"}
                    </p>
                    <p className="muted-sm">{bk.occasion}</p>
                    {bk.specialRequests && (
                      <p className="muted-sm">Note: {bk.specialRequests}</p>
                    )}
                  </div>
                  {user && bk.status !== "Cancelled" && bk.status !== "Completed" && (
                    <div className="info-card-actions">
                      <button
                        type="button"
                        className="btn-link-danger"
                        onClick={() => handleCancel(bk._id)}
                      >
                        Cancel Reservation
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Booking;
