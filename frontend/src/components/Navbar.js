import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Navbar() {
  const { user, logout, cartCount } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">SC</span>
          <span className="brand-text">
            <strong>Spice Craft</strong>
            <small>Kitchen &amp; Dining</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/menu" onClick={closeMenu}>
            Menu
          </NavLink>
          <NavLink to="/booking" onClick={closeMenu}>
            Reservations
          </NavLink>
          <NavLink to="/orders" className="nav-cart-link" onClick={closeMenu}>
            Orders
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
          {user && user.role === "admin" && (
            <NavLink to="/admin" className="nav-admin-link" onClick={closeMenu}>
              Admin
            </NavLink>
          )}

          <div className="nav-auth">
            {user ? (
              <div className="nav-user">
                <span className="user-avatar">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </span>
                <span className="user-name">{user.name}</span>
                <button type="button" onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm" onClick={closeMenu}>
                Sign In
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
