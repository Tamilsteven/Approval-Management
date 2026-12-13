import userAuth from "../models/userModel.js";

export const addEmp = async (req, res) => {
  try {
    const {
      ename,
      empid,
      email,
      department,
      approver,
      location,
      subject,
      urgency,
      category,
      buisness,
      cost,
      code,
      budget,
    } = req.body;

    // Parse cost safely to prevent Mongoose CastError on empty strings
    let parsedCost = 0;
    if (cost !== undefined && cost !== null && cost !== "") {
      const num = Number(String(cost).replace(/[^0-9.-]+/g, ""));
      parsedCost = isNaN(num) ? 0 : num;
    }

    const add = await userAuth.create({
      ename: ename || "",
      empid: empid || "",
      email: email || "",
      department: department || "",
      approver: approver || "",
      location: location || "",
      subject: subject || "",
      urgency: urgency || "low",
      category: category || "other",
      buisness: buisness || subject || "Internal Requisition",
      cost: parsedCost,
      code: code || "",
      budget: budget || "no",
    });

    console.log(`[Database] New request saved to MongoDB Atlas with ID: ${add._id}`);
    return res.status(201).json({
      msg: "Request submitted successfully and saved to database",
      add,
    });
  } catch (error) {
    console.error("Error in addEmp:", error);
    return res.status(500).json({
      msg: error.message || "Failed to save request to database",
    });
  }
};

export const getData = async (req, res) => {
  try {
    const getter = await userAuth.find().sort({ createdAt: -1 });
    return res.status(200).json({ msg: "Data fetched successfully", getter });
  } catch (error) {
    console.error("Error in getData:", error);
    return res.status(500).json({ msg: error.message || "Failed to fetch data" });
  }
};

export const myRequest = async (req, res) => {
  try {
    const { userid } = req.params;
    const updated = await userAuth.findByIdAndUpdate(userid, { status: "rejected" }, { new: true });
    if (!updated) {
      return res.status(404).json({ msg: "Request not found" });
    }
    return res.status(200).json({ msg: "Request updated", updated });
  } catch (error) {
    console.error("Error in myRequest:", error);
    return res.status(500).json({ msg: error.message || "Failed to update request" });
  }
};
