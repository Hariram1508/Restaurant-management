import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-mark">SC</span>
            <span className="brand-text">
              <strong>Spice Craft</strong>
              <small>Kitchen &amp; Dining</small>
            </span>
          </div>
          <p>
            Modern Indian cuisine crafted with heirloom spices, fresh local ingredients,
            and warm hospitality. Dine in, reserve a table, or order straight to your door.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/menu">Our Menu</Link>
          <Link to="/booking">Book a Table</Link>
          <Link to="/orders">Orders &amp; Cart</Link>
        </div>

        <div className="footer-col">
          <h4>Opening Hours</h4>
          <p>Mon – Fri: 11:30 AM – 10:30 PM</p>
          <p>Sat – Sun: 11:00 AM – 11:30 PM</p>
          <p>Express Delivery: 30–40 min</p>
        </div>

        <div className="footer-col">
          <h4>Visit Us</h4>
          <p>42 Anna Nagar East, Chennai</p>
          <p>+91 98765 43210</p>
          <p>hello@spicecraft.in</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Spice Craft Smart Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
