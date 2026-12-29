const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    menuId: {
      type: String,
      required: true
    },
    foodName: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    image: {
      type: String,
      default: ""
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    customerName: {
      type: String,
      default: ""
    },
    customerEmail: {
      type: String,
      default: ""
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: [(v) => v.length > 0, "Order must contain at least one item"]
    },
    subtotal: {
      type: Number,
      required: true
    },
    tax: {
      type: Number,
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    orderType: {
      type: String,
      enum: ["delivery", "takeaway", "dine-in"],
      default: "delivery"
    },
    deliveryAddress: {
      type: String,
      default: ""
    },
    paymentMethod: {
      type: String,
      enum: ["cod", "upi", "card"],
      default: "cod"
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending"
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Preparing", "Ready", "Delivered", "Cancelled"],
      default: "Pending"
    },
    notes: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
