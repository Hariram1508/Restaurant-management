const Order = require("../models/Order");
const { isConnected } = require("../config/db");
const { mockOrders } = require("../services/mockData");

let offlineOrders = [...mockOrders];

const ALLOWED_STATUSES = ["Pending", "Confirmed", "Preparing", "Ready", "Delivered", "Cancelled"];

const generateOrderNumber = () => {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${random}`;
};

/* Place New Order (Authenticated) */
exports.createOrder = async (req, res) => {
  try {
    const { items, orderType, deliveryAddress, paymentMethod, notes } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Cart cannot be empty" });
    }

    if (orderType === "delivery" && (!deliveryAddress || !deliveryAddress.trim())) {
      return res.status(400).json({ message: "Please provide a delivery address" });
    }

    const normalizedItems = items.map((item) => ({
      menuId: String(item.menuId || item._id),
      foodName: item.foodName,
      price: Number(item.price),
      quantity: Math.max(1, Number(item.quantity) || 1),
      image: item.image || ""
    }));

    const subtotal = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + tax;

    const payload = {
      orderNumber: generateOrderNumber(),
      user: req.user.id,
      customerName: req.user.name || "Customer",
      customerEmail: req.user.email || "",
      items: normalizedItems,
      subtotal,
      tax,
      total,
      orderType: ["delivery", "takeaway", "dine-in"].includes(orderType) ? orderType : "delivery",
      deliveryAddress: deliveryAddress ? deliveryAddress.trim() : "",
      paymentMethod: ["cod", "upi", "card"].includes(paymentMethod) ? paymentMethod : "cod",
      paymentStatus: paymentMethod === "cod" ? "Pending" : "Paid",
      status: "Pending",
      notes: notes ? notes.trim() : ""
    };

    let order;
    if (isConnected()) {
      order = await Order.create(payload);
    } else {
      order = {
        _id: `ord-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString()
      };
      offlineOrders.unshift(order);
    }

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to place order" });
  }
};

/* Get Logged-in User's Orders */
exports.getMyOrders = async (req, res) => {
  try {
    let orders;
    if (isConnected()) {
      orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    } else {
      orders = offlineOrders
        .filter((o) => String(o.user) === String(req.user.id))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch orders" });
  }
};

/* Get All Orders (Admin) */
exports.getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    let orders;

    if (isConnected()) {
      const query = status && status !== "All" ? { status } : {};
      orders = await Order.find(query).sort({ createdAt: -1 });
    } else {
      orders =
        status && status !== "All"
          ? offlineOrders.filter((o) => o.status === status)
          : [...offlineOrders];
      orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch orders" });
  }
};

/* Update Order Status (Admin) */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}`
      });
    }

    let order;
    if (isConnected()) {
      order = await Order.findByIdAndUpdate(
        id,
        { status, ...(status === "Delivered" ? { paymentStatus: "Paid" } : {}) },
        { new: true }
      );
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
    } else {
      const idx = offlineOrders.findIndex((o) => String(o._id) === String(id));
      if (idx === -1) {
        return res.status(404).json({ message: "Order not found" });
      }
      offlineOrders[idx] = {
        ...offlineOrders[idx],
        status,
        ...(status === "Delivered" ? { paymentStatus: "Paid" } : {})
      };
      order = offlineOrders[idx];
    }

    res.status(200).json({
      message: "Order status updated",
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update order status" });
  }
};
