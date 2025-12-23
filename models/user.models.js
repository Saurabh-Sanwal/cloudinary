import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      // unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
   class:{
    type: String,
    required :true,
   },
   img:{
    type: String, 
    required :true,
   },
  },
  {
    timestamps: true,
  }
);

 export const User = mongoose.model("User", userSchema);

