const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB, isConnected } = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

dotenv.config();

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* DB Connection */
connectDB();

/* Routes */
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/bookings", bookingRoutes);

/* Home Route */
app.get("/", (req, res) => {
  res.json({
    message: "Smart Restaurant API Running",
    version: "2.0.0",
    dbConnected: isConnected(),
    endpoints: {
      auth: "/api/auth (POST /register, POST /login, GET /me)",
      menu: "/api/menu (GET /, POST /, PUT /:id, DELETE /:id)",
      orders: "/api/orders (POST /, GET /my, GET /, PUT /:id/status)",
      bookings: "/api/bookings (POST /, GET /my, GET /, PUT /:id/status, DELETE /:id)"
    }
  });
});

/* Health Check */
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    mode: isConnected() ? "mongodb" : "offline-mock",
    timestamp: new Date().toISOString()
  });
});

/* 404 Handler */
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

/* Global Error Handler */
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Smart Restaurant Server running on http://localhost:${PORT}`);
  console.log(`📍 Health Check: http://localhost:${PORT}/health\n`);
});
