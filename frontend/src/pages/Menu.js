import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import API from "../Services/api";
import { useApp } from "../context/AppContext";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80";

function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [diet, setDiet] = useState("all"); // all | veg | nonveg

  const { cart, cartCount, cartSubtotal, addToCart, updateCartQty } = useApp();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await API.get("/menu");
        setMenu(res.data);
        setError("");
      } catch (err) {
        setError("Could not reach server. Please ensure the backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(menu.map((m) => m.category)));
    return ["All", ...unique];
  }, [menu]);

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (diet === "veg" && !item.isVeg) return false;
      if (diet === "nonveg" && item.isVeg) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.foodName.toLowerCase().includes(q) ||
          (item.description || "").toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menu, category, diet, search]);

  const getCartQty = (id) => {
    const found = cart.find((c) => c._id === id);
    return found ? found.quantity : 0;
  };

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <span className="section-eyebrow">Our Kitchen</span>
          <h1>Explore The Menu</h1>
          <p className="muted">
            Freshly prepared to order using authentic spices and seasonal produce.
          </p>
        </div>

        <div className="menu-search-box">
          <input
            type="text"
            placeholder="Search dishes, e.g. Biryani, Paneer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="filters-bar">
        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="diet-toggle">
          <button
            type="button"
            className={`pill-sm ${diet === "all" ? "active" : ""}`}
            onClick={() => setDiet("all")}
          >
            All
          </button>
          <button
            type="button"
            className={`pill-sm veg ${diet === "veg" ? "active" : ""}`}
            onClick={() => setDiet("veg")}
          >
            Veg
          </button>
          <button
            type="button"
            className={`pill-sm nonveg ${diet === "nonveg" ? "active" : ""}`}
            onClick={() => setDiet("nonveg")}
          >
            Non-Veg
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="menu-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="dish-card skeleton-card">
              <div className="skeleton skeleton-img" />
              <div className="dish-body">
                <div className="skeleton skeleton-line w-60" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line w-40" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredMenu.length === 0 ? (
        <div className="empty-state">
          <h3>No dishes found</h3>
          <p>Try clearing your search or choosing a different category.</p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setDiet("all");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => {
            const qty = getCartQty(item._id);
            const unavailable = item.available === false;

            return (
              <article
                key={item._id}
                className={`dish-card ${unavailable ? "unavailable" : ""}`}
              >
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
                  {unavailable && <span className="sold-out-overlay">Sold Out</span>}
                </div>

                <div className="dish-body">
                  <div className="dish-meta">
                    <span className="dish-cat">{item.category}</span>
                    <span className="dish-rating">
                      ★ {item.rating || 4.5} • {item.prepTime || "20 min"}
                    </span>
                  </div>
                  <h3>{item.foodName}</h3>
                  <p className="dish-desc">{item.description || "Chef's special preparation."}</p>

                  <div className="dish-footer">
                    <span className="dish-price">₹{item.price}</span>

                    {unavailable ? (
                      <button type="button" className="btn btn-disabled btn-sm" disabled>
                        Unavailable
                      </button>
                    ) : qty > 0 ? (
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item._id, qty - 1)}
                        >
                          −
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item._id, qty + 1)}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => addToCart(item)}
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Floating Cart Bar */}
      {cartCount > 0 && (
        <div className="floating-cart-bar">
          <div>
            <strong>
              {cartCount} {cartCount === 1 ? "item" : "items"} in cart
            </strong>
            <span>Subtotal: ₹{cartSubtotal}</span>
          </div>
          <Link to="/orders" className="btn btn-primary btn-sm">
            Proceed to Checkout →
          </Link>
        </div>
      )}
    </div>
  );
}

export default Menu;
