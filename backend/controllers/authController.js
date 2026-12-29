const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { isConnected } = require("../config/db");
const { mockUsers } = require("../services/mockData");

const offlineUsers = [...mockUsers];

const signToken = (user) =>
  jwt.sign(
    {
      id: user._id.toString(),
      role: user.role || "customer",
      name: user.name,
      email: user.email
    },
    process.env.JWT_SECRET || "smartrestaurantsecret",
    { expiresIn: "7d" }
  );

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone || "",
  role: user.role || "customer"
});

/* Register User */
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email, and password"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const hashedPassword = await bcrypt.hash(password, 10);

    let user;
    if (isConnected()) {
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(400).json({
          message: "An account with this email already exists"
        });
      }

      user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        phone: phone || "",
        role: "customer"
      });
    } else {
      const existing = offlineUsers.find((u) => u.email === normalizedEmail);
      if (existing) {
        return res.status(400).json({
          message: "An account with this email already exists"
        });
      }

      user = {
        _id: `u-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        passwordHash: hashedPassword,
        phone: phone || "",
        role: "customer"
      };
      offlineUsers.push(user);
    }

    const token = signToken(user);

    res.status(201).json({
      message: "Registration successful",
      token,
      user: sanitizeUser(user)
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

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let user;

    if (isConnected()) {
      user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
      }
    } else {
      user = offlineUsers.find((u) => u.email === normalizedEmail);
      if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      if (user.passwordPlain) {
        if (user.passwordPlain !== password) {
          return res.status(400).json({ message: "Invalid email or password" });
        }
      } else if (user.passwordHash) {
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
          return res.status(400).json({ message: "Invalid email or password" });
        }
      } else {
        return res.status(400).json({ message: "Invalid email or password" });
      }
    }

    const token = signToken(user);

    res.status(200).json({
      message: "Login successful",
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Login failed"
    });
  }
};

/* Get Current User */
exports.getMe = async (req, res) => {
  try {
    if (isConnected()) {
      const user = await User.findById(req.user.id).select("-password");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.status(200).json({ user: sanitizeUser(user) });
    }

    const user = offlineUsers.find((u) => u._id.toString() === req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user: sanitizeUser(user) });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load user" });
  }
};
