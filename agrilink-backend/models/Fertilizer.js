import mongoose from "mongoose";

const FertilizerSchema = new mongoose.Schema(
  {
    crop: { type: String, required: true },
    soilType: { type: String, required: true },
    npk: { type: String },
    schedule: { type: String },
    tips: { type: String },
  },
  { timestamps: true }
);

const Fertilizer = mongoose.model("Fertilizer", FertilizerSchema);

export default Fertilizer;
