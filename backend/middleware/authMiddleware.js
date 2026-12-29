const jwt = require("jsonwebtoken");

const JWT_SECRET = () => process.env.JWT_SECRET || "smartrestaurantsecret";

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }
  return null;
};

/* Require authenticated user */
const protect = (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    return res.status(401).json({
      message: "Access denied. Please login to continue."
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET());
    req.user = {
      id: decoded.id,
      role: decoded.role || "customer",
      name: decoded.name || "",
      email: decoded.email || ""
    };
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token. Please login again."
    });
  }
};

/* Attach user if token is valid, otherwise continue as guest */
const optionalAuth = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET());
    req.user = {
      id: decoded.id,
      role: decoded.role || "customer",
      name: decoded.name || "",
      email: decoded.email || ""
    };
  } catch (error) {
    req.user = null;
  }
  next();
};

/* Require admin role */
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      message: "Forbidden. Admin access required."
    });
  }
  next();
};

module.exports = { protect, optionalAuth, adminOnly };
