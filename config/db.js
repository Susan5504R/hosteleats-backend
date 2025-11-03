import mongoose from "mongoose";

export const connectDB = async () => {
  try {
await mongoose.connect("mongodb+srv://Susan5504R:NiSa%401202@cluster0.hkknafl.mongodb.net/HostelEatsDB?retryWrites=true&w=majority");
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Failed:", error.message);
  }
};
