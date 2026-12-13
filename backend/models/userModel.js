import mongoose from "mongoose";

const userAuth = new mongoose.Schema(
  {
    ename: { type: String, default: "" },
    empid: { type: String, default: "" },
    email: { type: String, default: "" },
    department: { type: String, default: "" },
    approver: { type: String, default: "" },
    location: { type: String, default: "" },
    subject: { type: String, default: "" },
    urgency: { type: String, default: "low" },
    category: { type: String, default: "other" },
    buisness: { type: String, default: "" },
    cost: { type: Number, default: 0 },
    code: { type: String, default: "" },
    budget: { type: String, default: "no" },
  },
  { timestamps: true }
);

const authModel = mongoose.model("userData", userAuth);
export default authModel;
