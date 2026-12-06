import express from "express";

const router = express.Router();

// Yield Prediction API
router.post("/predict", async (req, res) => {
  try {
    const { crop, area, season } = req.body;

    // Dummy AI logic (future me ML model call karenge)
    const baseYield = {
      wheat: 20,
      rice: 18,
      maize: 15,
      sugarcane: 40,
      potato: 22
    };

    const cropKey = crop.toLowerCase();
    const perAcre = baseYield[cropKey] || 12;

    const totalYield = perAcre * Number(area);

    return res.json({
      expectedYield: totalYield,
      perAcre: perAcre,
      comment: `Estimated yield for ${crop} in ${season} season.`
    });

  } catch (err) {
    console.error("Yield API error:", err);
    res.status(500).json({ message: "Yield prediction failed" });
  }
});

export default router;
