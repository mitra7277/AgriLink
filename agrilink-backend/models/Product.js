// models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // farmer
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true, // e.g. "Wheat (High Quality)"
    },
    cropType: {
      type: String, // e.g. "Wheat", "Rice", "Potato"
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    quantity: {
      value: { type: Number, required: true }, // e.g. 50
      unit: {
        type: String,
        enum: ["kg", "quintal", "ton"],
        default: "kg",
      },
    },
    pricePerUnit: {
      type: Number,
      required: true, // per unit price
    },
    location: {
      state: String,
      district: String,
      village: String,
      pincode: String,
    },
    images: [
      {
        url: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
