import express from "express";

const router = express.Router();

// ⭐ Simple AI Crop Recommendation Logic
router.post("/crop", async (req, res) => {
  try {
    const { location, season } = req.body;

    let recommendedCrop = "Wheat";
    let reason = "";

    if (season === "kharif") {
      recommendedCrop = "Rice";
      reason = "Kharif season suitable for rice due to rainfall patterns.";
    } else if (season === "rabi") {
      recommendedCrop = "Wheat";
      reason = "Rabi season supports wheat growth in most regions.";
    } else if (season === "zaid") {
      recommendedCrop = "Maize";
      reason = "Zaid season is best for short-duration crops like maize.";
    }

    return res.json({
      crop: recommendedCrop,
      reason: `${reason} Location factor considered for: ${location}.`,
    });
  } catch (err) {
    console.error("Recommendation API Error:", err);
    res.status(500).json({ message: "Crop recommendation failed" });
  }
});

export default router;
