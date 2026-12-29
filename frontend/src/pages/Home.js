import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../Services/api";
import { useApp } from "../context/AppContext";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80";

function Home() {
  const [featured, setFeatured] = useState([]);
  const { addToCart } = useApp();

  useEffect(() => {
    API.get("/menu?availableOnly=true")
      .then((res) => setFeatured(res.data.slice(0, 4)))
      .catch(() => setFeatured([]));
  }, []);

  const stats = [
    { value: "4.9★", label: "Guest Rating" },
    { value: "50+", label: "Signature Dishes" },
    { value: "30 min", label: "Express Delivery" },
    { value: "100%", label: "Fresh Daily" }
  ];

  const features = [
    {
      icon: "🍲",
      title: "Heirloom Recipes",
      description: "Slow-cooked curries, charcoal tandoor classics, and house-ground spice blends."
    },
    {
      icon: "🪑",
      title: "Instant Reservations",
      description: "Pick your date, time slot, and occasion in seconds with live confirmation."
    },
    {
      icon: "⚡",
      title: "Smart Ordering",
      description: "Order for delivery, takeaway, or dine-in and track every kitchen milestone."
    }
  ];

  const reviews = [
    {
      name: "Priya Subramanian",
      role: "Regular Guest",
      text: "The Hyderabadi Biryani and Mango Lassi are unmatched. Booking a table for our anniversary was effortless!"
    },
    {
      name: "Karthik Nair",
      role: "Food Blogger",
      text: "Crisp Masala Dosa, smoky Paneer Tikka, and genuinely fast delivery. Easily the best modern Indian kitchen in town."
    },
    {
      name: "Ananya Rao",
      role: "Weekend Diner",
      text: "Love being able to see order status live and re-order our family favorites in two clicks."
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">Modern Indian Kitchen &amp; Bistro</span>
            <h1>
              Crafted Spices, <br />
              <span>Unforgettable</span> Dining.
            </h1>
            <p className="hero-subtitle">
              Reserve your table effortlessly or order freshly prepared Indian classics
              delivered hot from our kitchen to your doorstep.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary btn-lg">
                Explore Menu
              </Link>
              <Link to="/booking" className="btn btn-outline-light btn-lg">
                Book a Table
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80"
                alt="Signature Indian feast"
              />
              <div className="hero-float-card">
                <span className="float-badge">Chef&apos;s Pick</span>
                <strong>Hyderabadi Biryani</strong>
                <small>₹300 • ★ 4.9</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="stat-item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Dishes */}
      {featured.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Most Loved</span>
              <h2>Signature Dishes</h2>
            </div>
            <Link to="/menu" className="btn btn-ghost">
              View Full Menu →
            </Link>
          </div>

          <div className="menu-grid">
            {featured.map((item) => (
              <article key={item._id} className="dish-card">
                <div className="dish-img-wrap">
                  <img
                    src={item.image || FALLBACK_IMG}
                    alt={item.foodName}
                    onError={(e) => {
                      e.target.src = FALLBACK_IMG;
                    }}
                  />
                  <span className={`diet-badge ${item.isVeg ? "veg" : "nonveg"}`}>
                    <i /> {item.isVeg ? "Veg" : "Non-Veg"}
                  </span>
                </div>
                <div className="dish-body">
                  <div className="dish-meta">
                    <span className="dish-cat">{item.category}</span>
                    <span className="dish-rating">★ {item.rating || 4.6}</span>
                  </div>
                  <h3>{item.foodName}</h3>
                  <p className="dish-desc">{item.description}</p>
                  <div className="dish-footer">
                    <span className="dish-price">₹{item.price}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => addToCart(item)}
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-head center">
            <span className="section-eyebrow">The Experience</span>
            <h2>Why Dine With Spice Craft</h2>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section container">
        <div className="section-head center">
          <span className="section-eyebrow">Testimonials</span>
          <h2>Loved By Our Guests</h2>
        </div>

        <div className="reviews-grid">
          {reviews.map((rev) => (
            <div key={rev.name} className="review-card">
              <div className="review-stars">★★★★★</div>
              <p>&ldquo;{rev.text}&rdquo;</p>
              <div className="review-author">
                <strong>{rev.name}</strong>
                <span>{rev.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div>
            <h2>Planning a dinner tonight?</h2>
            <p>Reserve a cozy table in advance or order your favorites with zero hassle.</p>
          </div>
          <div className="cta-actions">
            <Link to="/booking" className="btn btn-primary btn-lg">
              Reserve Now
            </Link>
            <Link to="/orders" className="btn btn-outline-light btn-lg">
              View Cart
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
