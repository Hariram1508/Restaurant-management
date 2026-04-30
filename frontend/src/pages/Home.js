import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const features = [
    {
      title: "Browse Menu",
      description: "Explore our delicious food items",
      link: "/menu"
    },
    {
      title: "Book Table",
      description: "Reserve your favorite table online",
      link: "/booking"
    },
    {
      title: "Place Order",
      description: "Order food for delivery",
      link: "/orders"
    }
  ];

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to Smart Restaurant</h1>
        <p className="tagline">Book Tables | Order Food | Smart Dining Experience</p>
        <div className="hero-buttons">
          <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
          <Link to="/booking" className="btn btn-secondary">Book Table</Link>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link to={feature.link} className="feature-link">Explore →</Link>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section">
        <h2>About Us</h2>
        <p>
          Smart Restaurant is a modern dining platform that brings convenience and excellence to your dining experience. 
          With our easy-to-use interface, you can browse our menu, book tables, and place orders with just a few clicks.
        </p>
      </div>
    </div>
  );
}

export default Home;