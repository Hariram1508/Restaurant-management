import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../Services/api";
import { useApp } from "../context/AppContext";

const STEPS = ["Pending", "Confirmed", "Preparing", "Delivered"];

function Orders() {
  const {
    user,
    cart,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    showToast
  } = useApp();

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [placing, setPlacing] = useState(false);

  const [orderType, setOrderType] = useState("delivery");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [notes, setNotes] = useState("");

  const tax = Math.round(cartSubtotal * 0.05);
  const total = cartSubtotal + tax;

  const fetchOrders = useCallback(async () => {
    if (!user) {
      setOrders([]);
      return;
    }
    try {
      setLoadingOrders(true);
      const res = await API.get("/orders/my");
      setOrders(res.data);
    } catch {
      setOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  }, [user]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!user) {
      showToast("Please sign in to place your order", "info");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      showToast("Your cart is empty", "error");
      return;
    }

    if (orderType === "delivery" && !deliveryAddress.trim()) {
      showToast("Please enter a delivery address", "error");
      return;
    }

    try {
      setPlacing(true);
      const res = await API.post("/orders", {
        items: cart.map((item) => ({
          menuId: item._id,
          foodName: item.foodName,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        orderType,
        deliveryAddress,
        paymentMethod,
        notes
      });

      setOrders((prev) => [res.data.order, ...prev]);
      clearCart();
      setNotes("");
      showToast(`Order ${res.data.order.orderNumber} placed successfully!`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to place order", "error");
    } finally {
      setPlacing(false);
    }
  };

  const getStepIndex = (status) => {
    if (status === "Ready") return 2;
    return STEPS.indexOf(status);
  };

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <span className="section-eyebrow">Cart &amp; Tracking</span>
          <h1>Your Orders</h1>
          <p className="muted">Review your cart, checkout cleanly, and track live status.</p>
        </div>
        <Link to="/menu" className="btn btn-ghost">
          ← Continue Browsing
        </Link>
      </div>

      <div className="two-col-layout orders-grid">
        {/* Shopping Cart & Checkout */}
        <div className="panel">
          <h2>Shopping Cart ({cart.length})</h2>

          {cart.length === 0 ? (
            <div className="empty-inline">
              <p>Your cart is currently empty. Add something delicious from our menu!</p>
              <Link to="/menu" className="btn btn-primary btn-sm">
                Browse Menu
              </Link>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="form-stack">
              <div className="cart-list">
                {cart.map((item) => (
                  <div key={item._id} className="cart-row">
                    <div className="cart-item-info">
                      <strong>{item.foodName}</strong>
                      <span className="muted-sm">₹{item.price} each</span>
                    </div>

                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item._id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item._id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-line-total">₹{item.price * item.quantity}</div>

                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() => removeFromCart(item._id)}
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="divider" />

              {/* Order Type */}
              <div className="form-group">
                <label>Order Type</label>
                <div className="segment-group">
                  {[
                    { value: "delivery", label: "Delivery" },
                    { value: "takeaway", label: "Takeaway" },
                    { value: "dine-in", label: "Dine-In" }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`segment-btn ${orderType === opt.value ? "active" : ""}`}
                      onClick={() => setOrderType(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {orderType === "delivery" && (
                <div className="form-group">
                  <label>Delivery Address *</label>
                  <textarea
                    rows="2"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="House no., street, landmark, city"
                    required
                  />
                </div>
              )}

              {/* Payment Method */}
              <div className="form-group">
                <label>Payment Method</label>
                <div className="segment-group">
                  {[
                    { value: "cod", label: "Cash" },
                    { value: "upi", label: "UPI" },
                    { value: "card", label: "Card" }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`segment-btn ${paymentMethod === opt.value ? "active" : ""}`}
                      onClick={() => setPaymentMethod(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Kitchen Note (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Less spicy, extra chutney..."
                />
              </div>

              {/* Price Summary */}
              <div className="bill-summary">
                <div className="bill-row">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                <div className="bill-row">
                  <span>GST (5%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="bill-row total">
                  <span>Total Payable</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={placing}>
                {placing
                  ? "Placing Order..."
                  : user
                  ? `Place Order • ₹${total}`
                  : "Sign In to Place Order"}
              </button>
            </form>
          )}
        </div>

        {/* Order History */}
        <div className="panel">
          <h2>Order History</h2>

          {!user ? (
            <div className="empty-inline">
              <p>Sign in to view your past orders and track live kitchen status.</p>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Sign In →
              </Link>
            </div>
          ) : loadingOrders ? (
            <p className="muted">Loading your orders...</p>
          ) : orders.length === 0 ? (
            <div className="empty-inline">
              <p>No orders placed yet.</p>
            </div>
          ) : (
            <div className="list-stack">
              {orders.map((order) => {
                const activeIdx = getStepIndex(order.status);
                const isCancelled = order.status === "Cancelled";

                return (
                  <div key={order._id} className="info-card">
                    <div className="info-card-head">
                      <div>
                        <strong>{order.orderNumber}</strong>
                        <span className="muted-sm">
                          {new Date(order.createdAt).toLocaleDateString()} •{" "}
                          {order.orderType.toUpperCase()}
                        </span>
                      </div>
                      <span className={`status-badge status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="order-items-text">
                      {order.items.map((it) => `${it.foodName} ×${it.quantity}`).join(", ")}
                    </div>

                    {!isCancelled && (
                      <div className="progress-track">
                        {STEPS.map((step, idx) => (
                          <div
                            key={step}
                            className={`progress-step ${idx <= activeIdx ? "done" : ""}`}
                          >
                            <span className="step-dot" />
                            <small>{step}</small>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="info-card-foot">
                      <span className="muted-sm">
                        Payment: {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
                      </span>
                      <strong>₹{order.total}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;
