// middleware/auth.js
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import 'dotenv/config'

// Verify if user is logged in
export const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer token
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id); // attach user info to request
    if (!req.user) return res.status(401).json({ message: "User not found" });
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token", error });
  }
};

// Remove verifyAdmin since RBAC is not needed
