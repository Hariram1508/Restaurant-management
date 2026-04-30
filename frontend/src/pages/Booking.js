import React, { useState } from "react";

function Booking() {
  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2"
  });
  const [message, setMessage] = useState("");
  const [bookings, setBookings] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData({ ...bookingData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!bookingData.name || !bookingData.email || !bookingData.phone || !bookingData.date || !bookingData.time) {
      setMessage("Please fill all fields!");
      return;
    }

    // Add booking to list
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: "Confirmed"
    };

    setBookings([...bookings, newBooking]);
    setMessage("Table booked successfully!");

    // Reset form
    setBookingData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2"
    });

    // Clear message after 3 seconds
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="booking-container">
      <div className="booking-form-section">
        <h1>Book a Table</h1>
        
        {message && <div className={`message ${message.includes("successfully") ? "success" : "error"}`}>{message}</div>}

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={bookingData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={bookingData.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={bookingData.phone}
                onChange={handleChange}
                placeholder="9876543210"
              />
            </div>

            <div className="form-group">
              <label>Number of Guests *</label>
              <select name="guests" value={bookingData.guests} onChange={handleChange}>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="7">7 Guests</option>
                <option value="8">8+ Guests</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date *</label>
              <input
                type="date"
                name="date"
                value={bookingData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Time *</label>
              <input
                type="time"
                name="time"
                value={bookingData.time}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="btn-submit">Book Table</button>
        </form>
      </div>

      <div className="bookings-list-section">
        <h2>Your Bookings</h2>
        
        {bookings.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-info">
                  <p><strong>Name:</strong> {booking.name}</p>
                  <p><strong>Date:</strong> {booking.date}</p>
                  <p><strong>Time:</strong> {booking.time}</p>
                  <p><strong>Guests:</strong> {booking.guests}</p>
                  <span className="status">{booking.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;