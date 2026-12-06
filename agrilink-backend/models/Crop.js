import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },          // Crop name
    cropType: { type: String },                      // Wheat, Rice, Maize
    state: { type: String },                         // Bihar, UP, etc.
    price: { type: Number },                         // Market price
    quantity: { type: Number, default: 0 },          // Available stock
    image: { type: String },                         // Optional crop image
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Farmer ID
    location: { type: String },                      // Village/City
  },
  { timestamps: true }
);

export default mongoose.model("Crop", cropSchema);
