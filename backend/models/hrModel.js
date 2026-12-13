import mongoose from "mongoose";

// One record per request, created when HR finalizes it.
// HR's final status is copied from the manager's decision
// (manager approved -> approved, otherwise -> rejected).
const hrDecisionSchema = new mongoose.Schema(
  {
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userAuth", // must match the model name of your requests model
      required: true,
      unique: true, // a request can only be finalized once
    },
    status: { type: String, enum: ["approved", "rejected"], required: true },
    decidedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);


const hrStatus= mongoose.model("HrDecision", hrDecisionSchema);
export default hrStatus;