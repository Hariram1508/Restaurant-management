const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB } = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const menuRoutes = require("./routes/menuRoutes");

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

/* Home Route */
app.get("/", (req, res) => {
  res.json({
    message: "🍽️ Smart Restaurant Backend Running...",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth (register, login)",
      menu: "/api/menu (get, add, delete items)"
    }
  });
});

/* Health Check */
app.get("/health", (req, res) => {
  res.json({ status: "✅ Backend is running" });
});

/* 404 Handler */
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 Health Check: http://localhost:${PORT}/health\n`);
});