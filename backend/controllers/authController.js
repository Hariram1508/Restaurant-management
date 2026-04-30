const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { isConnected } = require("../config/db");

/* Register User */
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide all required fields"
      });
    }

    // Only check DB if connected
    if (isConnected()) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          message: "User already exists"
        });
      }
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Only save to DB if connected
    let user;
    if (isConnected()) {
      user = await User.create({
        name,
        email,
        password: hashedPassword
      });
    } else {
      // Return mock response if DB is not connected
      user = { _id: Date.now(), name, email };
    }

    res.status(201).json({
      message: "✅ User Registered Successfully",
      user: { _id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message || "Registration failed"
    });
  }
};

/* Login User */
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password"
      });
    }

    let user;

    if (isConnected()) {
      /* Find User from DB */
      user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({
          message: "User not found"
        });
      }

      /* Compare Password */
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid credentials"
        });
      }
    } else {
      // Demo login for offline mode
      if (email === "hari@gmail.com" && password === "123456") {
        user = { _id: "1", name: "Hari", email: "hari@gmail.com" };
      } else if (email === "admin@restaurant.com" && password === "admin123") {
        user = { _id: "2", name: "Admin", email: "admin@restaurant.com" };
      } else {
        return res.status(400).json({
          message: "Invalid credentials"
        });
      }
    }

    /* Generate JWT */
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "smartrestaurantsecret",
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "✅ Login Successful",
      token,
      user: { _id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message || "Login failed"
    });
  }
};