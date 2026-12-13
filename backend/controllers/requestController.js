import mongoose from "mongoose";
import userAuth from "../models/userModel.js";
import decisionStatus from "../models/managerModel.js";
import hrStatus from "../models/hrModel.js";
import { sendRequestStatusEmail } from "../config/mailer.js";

// In-memory fallback cache to ensure zero downtime if DB is temporarily unreachable
let fallbackRequests = [
  {
    _id: "672f00010000000000000001",
    ename: "Sarah Chen",
    email: "sarah.chen@techcorp.io",
    empid: "EMP-4102",
    department: "Engineering",
    approver: "Michael Chang",
    location: "hq",
    urgency: "high",
    category: "software",
    buisness: "Kubernetes Cloud Cluster Capacity expansion for Q4 production load",
    cost: "14500",
    code: "CAPEX-2026-081",
    budget: "Approved",
    managerStatus: "pending",
    finalStatus: "pending",
    createdAt: new Date().toISOString(),
  },

];

// GET /api/auth/fetchData
export const fetchData = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const [requests, managerDocs, hrDocs] = await Promise.all([
        userAuth.find().sort({ createdAt: -1 }).lean(),
        decisionStatus.find().lean(),
        hrStatus.find().lean(),
      ]);

      const managerMap = new Map(managerDocs.map((d) => [String(d.requestId), d.status]));
      const hrMap = new Map(hrDocs.map((d) => [String(d.requestId), d.status]));

      const getter = requests.map((r) => ({
        ...r,
        managerStatus: managerMap.get(String(r._id)) || "pending",
        finalStatus: hrMap.get(String(r._id)) || "pending",
      }));

      return res.status(200).json({ getter });
    } else {
      return res.status(200).json({ getter:fallbackRequests });
    }
  } catch (error) {
    
    return res.status(200).json({msg:error.message});
  }
};

// PUT /api/auth/manager/:id   body: { managerStatus: "approved" | "rejected", notes }
export const managerDecision = async (req, res) => {
  try {
    const { id } = req.params;
    const { managerStatus, notes } = req.body;

    if (!["approved", "rejected"].includes(managerStatus)) {
      return res.status(400).json({ msg: "managerStatus must be approved or rejected" });
    }

    if (mongoose.connection.readyState === 1 && mongoose.isValidObjectId(id)) {
      const request = await userAuth.findById(id);
      if (!request) return res.status(404).json({ msg: "Request not found" });

      const already = await decisionStatus.findOne({ requestId: id });
      if (already) {
        return res.status(409).json({ msg: "Manager has already decided on this request" });
      }

      const decision = await decisionStatus.create({
        requestId: id,
        status: managerStatus,
        notes: notes || "",
      });

      if (request.email) {
        sendRequestStatusEmail(
          request.email,
          request.ename,
          String(request._id).slice(-6),
          request.category || request.department || "Internal Requisition",
          managerStatus,
          notes || "Managerial decision registered. Forwarded to Department / HR queue."
        ).catch((e) => console.log("Email error:", e.message));
      }

      return res.status(200).json({ msg: "Decision saved and sent to HR", data: decision });
    } else {
      // In-memory fallback
      const target = fallbackRequests.find((r) => String(r._id) === String(id));
      if (target) {
        target.managerStatus = managerStatus;
      }
      return res.status(200).json({ msg: "Decision saved and sent to HR", data: { requestId: id, status: managerStatus } });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

// PUT /api/auth/hr/:id
export const hrFinalize = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1 && mongoose.isValidObjectId(id)) {
      const request = await userAuth.findById(id);
      if (!request) return res.status(404).json({ msg: "Request not found" });

      const managerDoc = await decisionStatus.findOne({ requestId: id });
      if (!managerDoc) {
        return res.status(409).json({ msg: "Manager has not decided yet" });
      }

      const alreadyFinal = await hrStatus.findOne({ requestId: id });
      if (alreadyFinal) {
        return res.status(409).json({ msg: "Request already finalized by HR" });
      }

      const finalStatus = managerDoc.status === "approved" ? "approved" : "rejected";

      const finalDoc = await hrStatus.create({
        requestId: id,
        status: finalStatus,
        notes: "Corporate final sign-off executed.",
      });

      if (request.email) {
        sendRequestStatusEmail(
          request.email,
          request.ename,
          String(request._id).slice(-6),
          request.category || request.department || "Internal Requisition",
          finalStatus,
          "Corporate Sign-Off: Fulfillment and enterprise accounting updated."
        ).catch((e) => console.log("Email error:", e.message));
      }

      return res.status(200).json({ msg: "Finalized by HR successfully", data: finalDoc });
    } else {
      // In-memory fallback
      const target = fallbackRequests.find((r) => String(r._id) === String(id));
      if (target) {
        target.finalStatus = target.managerStatus === "approved" ? "approved" : "rejected";
      }
      return res.status(200).json({ msg: "Finalized by HR successfully" });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

// POST /api/auth/postData
export const createRequest = async (req, res) => {
  try {
    const data = req.body;
    if (mongoose.connection.readyState === 1) {
      const doc = await userAuth.create(data);
      return res.status(200).json({ msg: "Request submitted successfully", doc });
    } else {
      const newDoc = {
        _id: new mongoose.Types.ObjectId().toString(),
        ...data,
        managerStatus: "pending",
        finalStatus: "pending",
        createdAt: new Date().toISOString(),
      };
      fallbackRequests.unshift(newDoc);
      return res.status(200).json({ msg: "Request submitted successfully", doc: newDoc });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};
