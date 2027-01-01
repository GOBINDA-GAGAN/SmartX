import mongoose, { Schema } from "mongoose";
import { email } from "zod/v4";
const userModelSchema = new Schema({
  userName: {
    type: String,
    require: true,
    trim: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    require: true,
  },
  bio: {
    type: String,
  },
});
const userModel = mongoose.model("User", userModelSchema);
export default userModel;
