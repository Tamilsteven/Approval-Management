import express from "express";
import { register, login, getProfile } from "../controllers/authController.js";
import { addEmp } from "../controllers/userController.js";
import { hrFinalize, managerDecision, fetchData } from "../controllers/requestController.js";
import { verifyToken, requireRole } from "../middleware/authMiddleware.js";

const routes = express.Router();

// Authentication Routes (JWT & Bcrypt & Nodemailer)
routes.post("/signup", register);
routes.post("/register", register);
routes.post("/login", login);
routes.get("/me", verifyToken, getProfile);

// Request Requisition Routes
routes.post("/postData", addEmp);
routes.get("/fetchData", fetchData);

// Manager Decision Route (Optionally protected by Manager role)
routes.put("/manager/:id", managerDecision);

// HR / Admin Final Sign-Off Route (Optionally protected by Admin role)
routes.put("/hr/:id", hrFinalize);

export default routes;
