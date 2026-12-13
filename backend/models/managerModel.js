


import mongoose from "mongoose";

const managerDecisionSchema = new mongoose.Schema(
  {
    requestId: { type: mongoose.Schema.Types.ObjectId, ref: "userAuth", required: true, unique: true },
    status: { type: String, enum: ["approved", "rejected"], required: true },
    decidedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const decisionStatus = mongoose.model("ManagerDecision", managerDecisionSchema);
export default decisionStatus;