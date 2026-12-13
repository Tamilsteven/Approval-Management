import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error("MONGO_URI not found in environment variables!");
      return;
    }

    const con = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 30000, // 30 seconds for reliable Atlas discovery
      connectTimeoutMS: 30000,
    });

    console.log(`MongoDB Atlas connected successfully: ${con.connection.host}`);
  } catch (error) {
    console.error("MongoDB Atlas connection error:", error.message);
    // Retry connection after 5 seconds
    setTimeout(connectDb, 5000);
  }
};

mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to MongoDB Atlas.");
});

mongoose.connection.on("error", (err) => {
  console.error("Mongoose connection runtime error:", err.message);
});

mongoose.connection.on("disconnected", () => {
  console.warn("Mongoose disconnected. Attempting to reconnect in 5s...");
  setTimeout(connectDb, 5000);
});

export default connectDb;
