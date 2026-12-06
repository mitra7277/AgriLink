import express from "express";
import Fertilizer from "../models/Fertilizer.js";

const router = express.Router();

// POST → Fertilizer advice
router.post("/advice", async (req, res) => {
  try {
    const { crop, area, soilType, season } = req.body;

    if (!crop || !area) {
      return res.status(400).json({ message: "Crop and area required" });
    }

    const npk = "N:40, P:20, K:20";
    const schedule = "Apply in 3 stages: 30%, 40%, 30%";
    const tips = "Use organic manure with NPK for better soil structure.";

    res.json({
      npk,
      schedule,
      tips,
    });
  } catch (error) {
    console.error("Fertilizer error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
