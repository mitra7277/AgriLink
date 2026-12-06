// routes/cropRoutes.js
import express from "express";
import {
  addCrop,
  getCrops,
  updateCrop,
  deleteCrop
} from "../controllers/cropController.js";

import auth from "../middleware/auth.js";

const router = express.Router();

// Add crop (Farmer)
router.post("/add", auth, addCrop);

// Get all crops (Public)
router.get("/", getCrops);

// Update crop (Farmer only)
router.put("/:id", auth, updateCrop);

// Delete crop (Farmer only)
router.delete("/:id", auth, deleteCrop);

export default router;
