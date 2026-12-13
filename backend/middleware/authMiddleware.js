import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

/**
 * Verify JWT Token Middleware
 */
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "123456789"
    );
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Invalid or expired token." });
  }
};

/**
 * Role-Based Access Control (RBAC) Authorization Middleware
 * e.g. requireRole('Manager', 'Admin')
 */
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ msg: "Access forbidden. User role not identified." });
    }

    const userRole = req.user.role.toLowerCase();
    const authorized = allowedRoles.map((r) => r.toLowerCase()).includes(userRole);

    if (!authorized) {
      return res.status(403).json({
        msg: `Access forbidden: Requires one of [${allowedRoles.join(", ")}] roles.`,
      });
    }

    next();
  };
};
