import mongoose from "mongoose";
import { env } from "./env.js";
const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URL);
    console.log("Mongodb Connected Successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};
export default connectDB;