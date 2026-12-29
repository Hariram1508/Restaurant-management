import React, { useState, useEffect, useCallback } from "react";
import API from "../Services/api";
import { useApp } from "../context/AppContext";

const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready",
  "Delivered",
  "Cancelled"
];

const BOOKING_STATUSES = ["Pending", "Confirmed", "Seated", "Completed", "Cancelled"];

const EMPTY_MENU_FORM = {
  foodName: "",
  description: "",
  price: "",
  category: "North Indian",
  image: "",
  isVeg: true,
  prepTime: "20 min",
  available: true
};

function Admin() {
  const { showToast } = useApp();
  const [tab, setTab] = useState("orders");

  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const [menuForm, setMenuForm] = useState(EMPTY_MENU_FORM);
  const [editingId, setEditingId] = useState(null);
  const [savingMenu, setSavingMenu] = useState(false);

  const loadAll = useCallback(async () => {
    try {
      setLoading(true);
      const [ordRes, bkRes, menuRes] = await Promise.all([
        API.get("/orders"),
        API.get("/bookings"),
        API.get("/menu")
      ]);
      setOrders(ordRes.data);
      setBookings(bkRes.data);
      setMenu(menuRes.data);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to load admin data", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleOrderStatus = async (orderId, status) => {
    try {
      const res = await API.put(`/orders/${orderId}/status`, { status });
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? res.data.order : o))
      );
      showToast(`Order marked as ${status}`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Status update failed", "error");
    }
  };

  const handleBookingStatus = async (bookingId, status) => {
    try {
      const res = await API.put(`/bookings/${bookingId}/status`, { status });
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? res.data.booking : b))
      );
      showToast(`Booking marked as ${status}`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Booking update failed", "error");
    }
  };

  const handleMenuFormSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingMenu(true);
      const payload = {
        ...menuForm,
        price: Number(menuForm.price)
      };

      if (editingId) {
        const res = await API.put(`/menu/${editingId}`, payload);
        setMenu((prev) =>
          prev.map((item) => (item._id === editingId ? res.data.item : item))
        );
        showToast("Dish updated successfully", "success");
      } else {
        const res = await API.post("/menu", payload);
        setMenu((prev) => [res.data.item, ...prev]);
        showToast("New dish added to menu", "success");
      }

      setMenuForm(EMPTY_MENU_FORM);
      setEditingId(null);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to save dish", "error");
    } finally {
      setSavingMenu(false);
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setMenuForm({
      foodName: item.foodName || "",
      description: item.description || "",
      price: item.price || "",
      category: item.category || "North Indian",
      image: item.image || "",
      isVeg: item.isVeg !== false,
      prepTime: item.prepTime || "20 min",
      available: item.available !== false
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleAvailability = async (item) => {
    try {
      const res = await API.put(`/menu/${item._id}`, {
        available: item.available === false
      });
      setMenu((prev) => prev.map((m) => (m._id === item._id ? res.data.item : m)));
      showToast(
        `${item.foodName} marked ${res.data.item.available ? "available" : "sold out"}`,
        "info"
      );
    } catch (err) {
      showToast("Failed to update availability", "error");
    }
  };

  const handleDeleteMenu = async (id) => {
    try {
      await API.delete(`/menu/${id}`);
      setMenu((prev) => prev.filter((item) => item._id !== id));
      showToast("Dish deleted", "info");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to delete dish", "error");
    }
  };

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const activeOrders = orders.filter(
    (o) => !["Delivered", "Cancelled"].includes(o.status)
  ).length;

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <span className="section-eyebrow">Management Console</span>
          <h1>Admin Dashboard</h1>
          <p className="muted">
            Monitor live orders, table reservations, and manage your menu in real time.
          </p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={loadAll}>
          ↻ Refresh Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="muted-sm">Total Revenue</span>
          <strong>₹{totalRevenue.toLocaleString("en-IN")}</strong>
        </div>
        <div className="kpi-card">
          <span className="muted-sm">Active Orders</span>
          <strong>{activeOrders}</strong>
        </div>
        <div className="kpi-card">
          <span className="muted-sm">Total Reservations</span>
          <strong>{bookings.length}</strong>
        </div>
        <div className="kpi-card">
          <span className="muted-sm">Menu Dishes</span>
          <strong>{menu.length}</strong>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-bar">
        <button
          type="button"
          className={`tab-btn ${tab === "orders" ? "active" : ""}`}
          onClick={() => setTab("orders")}
        >
          Orders ({orders.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${tab === "bookings" ? "active" : ""}`}
          onClick={() => setTab("bookings")}
        >
          Reservations ({bookings.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${tab === "menu" ? "active" : ""}`}
          onClick={() => setTab("menu")}
        >
          Menu Manager ({menu.length})
        </button>
      </div>

      {loading ? (
        <div className="panel">
          <p className="muted">Loading dashboard data...</p>
        </div>
      ) : tab === "orders" ? (
        <div className="panel table-wrap">
          {orders.length === 0 ? (
            <p className="muted">No orders yet.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Type</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <strong>{order.orderNumber}</strong>
                      <div className="muted-xs">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <div>{order.customerName}</div>
                      <div className="muted-xs">{order.customerEmail}</div>
                    </td>
                    <td>
                      {order.items
                        .map((i) => `${i.foodName} ×${i.quantity}`)
                        .join(", ")}
                    </td>
                    <td>
                      <span className="tag">{order.orderType}</span>
                    </td>
                    <td>
                      <strong>₹{order.total}</strong>
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={order.status}
                        onChange={(e) => handleOrderStatus(order._id, e.target.value)}
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : tab === "bookings" ? (
        <div className="panel table-wrap">
          {bookings.length === 0 ? (
            <p className="muted">No reservations yet.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Guest</th>
                  <th>Date &amp; Time</th>
                  <th>Party</th>
                  <th>Table</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((bk) => (
                  <tr key={bk._id}>
                    <td>
                      <strong>{bk.bookingCode}</strong>
                    </td>
                    <td>
                      <div>{bk.name}</div>
                      <div className="muted-xs">{bk.phone}</div>
                    </td>
                    <td>
                      {bk.date} • {bk.time}
                    </td>
                    <td>{bk.guests} Guests</td>
                    <td>{bk.tableNumber || "Auto"}</td>
                    <td>
                      <select
                        className="status-select"
                        value={bk.status}
                        onChange={(e) => handleBookingStatus(bk._id, e.target.value)}
                      >
                        {BOOKING_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <div className="two-col-layout admin-menu-layout">
          <div className="panel">
            <h2>{editingId ? "Edit Dish" : "Add New Dish"}</h2>
            <form onSubmit={handleMenuFormSubmit} className="form-stack">
              <div className="form-group">
                <label>Dish Name *</label>
                <input
                  type="text"
                  required
                  value={menuForm.foodName}
                  onChange={(e) =>
                    setMenuForm((p) => ({ ...p, foodName: e.target.value }))
                  }
                  placeholder="e.g. Chicken Chettinad"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={menuForm.price}
                    onChange={(e) =>
                      setMenuForm((p) => ({ ...p, price: e.target.value }))
                    }
                    placeholder="280"
                  />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <select
                    value={menuForm.category}
                    onChange={(e) =>
                      setMenuForm((p) => ({ ...p, category: e.target.value }))
                    }
                  >
                    <option>Rice</option>
                    <option>North Indian</option>
                    <option>South Indian</option>
                    <option>Appetizer</option>
                    <option>Bread</option>
                    <option>Dessert</option>
                    <option>Beverages</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Prep Time</label>
                  <input
                    type="text"
                    value={menuForm.prepTime}
                    onChange={(e) =>
                      setMenuForm((p) => ({ ...p, prepTime: e.target.value }))
                    }
                    placeholder="20 min"
                  />
                </div>
                <div className="form-group">
                  <label>Diet Type</label>
                  <select
                    value={menuForm.isVeg ? "veg" : "nonveg"}
                    onChange={(e) =>
                      setMenuForm((p) => ({ ...p, isVeg: e.target.value === "veg" }))
                    }
                  >
                    <option value="veg">Vegetarian</option>
                    <option value="nonveg">Non-Vegetarian</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  value={menuForm.image}
                  onChange={(e) =>
                    setMenuForm((p) => ({ ...p, image: e.target.value }))
                  }
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows="2"
                  value={menuForm.description}
                  onChange={(e) =>
                    setMenuForm((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Short appetizing description..."
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={savingMenu}>
                  {savingMenu
                    ? "Saving..."
                    : editingId
                    ? "Update Dish"
                    : "Add to Menu"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setEditingId(null);
                      setMenuForm(EMPTY_MENU_FORM);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="panel table-wrap">
            <h2>Current Menu</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <strong>{item.foodName}</strong>
                      <div className="muted-xs">{item.isVeg ? "Veg" : "Non-Veg"}</div>
                    </td>
                    <td>{item.category}</td>
                    <td>₹{item.price}</td>
                    <td>
                      <button
                        type="button"
                        className={`pill-sm ${
                          item.available !== false ? "veg active" : "nonveg active"
                        }`}
                        onClick={() => toggleAvailability(item)}
                      >
                        {item.available !== false ? "Available" : "Sold Out"}
                      </button>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn-link"
                          onClick={() => startEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-link-danger"
                          onClick={() => handleDeleteMenu(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
