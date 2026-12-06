import express from "express";

const router = express.Router();

// ⭐ Smart Price Estimation Logic (Combined with your earlier logic)
router.post("/estimate", async (req, res) => {
  try {
    const { crop, quantity, season, location } = req.body;

    // Default base price
    let basePrice = 1500;
    let demand = "Medium";

    // Crop-based price
    if (crop === "Wheat") basePrice = 2000;
    else if (crop === "Rice") basePrice = 1800;
    else if (crop === "Maize") basePrice = 1600;
    else if (crop === "Sugarcane") basePrice = 2500;
    else if (crop === "Potato") basePrice = 1200;
    else if (crop === "Pulses") basePrice = 2200;

    // Season adjustment
    if (season === "kharif" && (crop === "Rice" || crop === "Maize")) {
      basePrice += 150;
      demand = "High";
    } else if (season === "rabi" && crop === "Wheat") {
      basePrice += 200;
      demand = "High";
    } else if (season === "summer") {
      basePrice -= 100;
      demand = "Low";
    }

    // Quantity effect
    const qtyNum = Number(quantity) || 1;
    let totalPrice = basePrice * qtyNum;

    // Response
    return res.json({
      crop,
      quantity: qtyNum,
      season,
      location,
      basePricePerUnit: basePrice,
      demand,
      expectedTotalPrice: totalPrice,
      message: `Expected price for ${qtyNum} units of ${crop} in ${location} is around ₹${totalPrice}. Market demand is ${demand}.`,
    });

  } catch (err) {
    console.error("Price API error:", err);
    return res.status(500).json({ message: "Price prediction failed" });
  }
});

export default router;
