import React, { useState, useEffect } from "react";

function Orders() {
  const [orders, setOrders] = useState([
    {
      id: "ORD001",
      items: ["Chicken Biryani", "Naan", "Lassi"],
      total: 450,
      date: "2025-04-29",
      status: "Delivered"
    },
    {
      id: "ORD002",
      items: ["Butter Chicken", "Rice", "Salad"],
      total: 380,
      date: "2025-04-28",
      status: "Delivered"
    }
  ]);

  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
    updateCartTotal(savedCart);
  }, []);

  const updateCartTotal = (cartItems) => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setCartTotal(total);
  };

  const removeFromCart = (itemId) => {
    const updatedCart = cart.filter((item) => item._id !== itemId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    updateCartTotal(updatedCart);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    const updatedCart = cart.map((item) =>
      item._id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    updateCartTotal(updatedCart);
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const newOrder = {
      id: `ORD${String(orders.length + 1).padStart(3, "0")}`,
      items: cart.map((item) => `${item.foodName} x${item.quantity}`),
      total: cartTotal,
      date: new Date().toISOString().split("T")[0],
      status: "Pending"
    };

    setOrders([newOrder, ...orders]);
    setCart([]);
    setCartTotal(0);
    localStorage.removeItem("cart");
    alert("Order placed successfully!");
  };

  return (
    <div className="orders-container">
      <h1>🛒 Your Orders</h1>

      <div className="orders-content">
        <div className="orders-history">
          <h2>Order History</h2>
          
          {orders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-id">{order.id}</span>
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <div className="order-details">
                    <p><strong>Date:</strong> {order.date}</p>
                    <p><strong>Items:</strong> {order.items.join(", ")}</p>
                    <p><strong>Total:</strong> ₹{order.total}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart-section">
          <h2>Shopping Cart</h2>
          
          {cart.length === 0 ? (
            <p className="empty-cart">Cart is empty. Add items from Menu!</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item._id} className="cart-item">
                    <div className="item-info">
                      <p className="item-name">{item.foodName}</p>
                      <p className="price">₹{item.price}</p>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                    </div>
                    <div className="item-total">
                      ₹{item.price * item.quantity}
                    </div>
                    <button onClick={() => removeFromCart(item._id)} className="btn-remove">×</button>
                  </div>
                ))}
              </div>
              
              <div className="cart-total">
                <h3>Total: ₹{cartTotal}</h3>
                <button onClick={placeOrder} className="btn-order">Place Order</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;