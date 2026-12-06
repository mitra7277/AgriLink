const express = require("express");
const router = express.Router();
const axios = require("axios");

// Helper: simple crop database
const CROP_DATA = {
  wheat: {
    basePrice: 2200,        // ₹ per quintal
    yieldPerAcre: 18,       // quintal / acre
    npk: "120:60:40",
  },
  rice: {
    basePrice: 2100,
    yieldPerAcre: 20,
    npk: "100:40:40",
  },
  maize: {
    basePrice: 1900,
    yieldPerAcre: 16,
    npk: "120:60:30",
  },
};

// Default fallback crop info
function getCropInfo(cropName) {
  if (!cropName) {
    return CROP_DATA.wheat;
  }
  const key = cropName.toLowerCase();
  return CROP_DATA[key] || CROP_DATA.wheat;
}

router.post("/analyze", async (req, res) => {
  try {
    const { crop, location, area, season } = req.body;

    if (!location || !area) {
      return res.status(400).json({
        message: "Location and area are required.",
      });
    }

    const AREA = Number(area) || 1;
    const CROP_NAME = crop || "Wheat";
    const cropInfo = getCropInfo(crop);

    // 1) WEATHER (Live from OpenWeather)
    const apiKey = process.env.WEATHER_API_KEY;
    const city = location;

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${apiKey}&units=metric`;

    const weatherRes = await axios.get(weatherUrl);
    const w = weatherRes.data;

    const weather = {
      city: w.name,
      temp: w.main.temp,
      feelsLike: w.main.feels_like,
      condition: w.weather?.[0]?.description || "N/A",
      humidity: w.main.humidity,
      rainChance: w.clouds?.all ?? 0,
      windSpeed: w.wind?.speed ?? 0,
    };

    // 2) CROP RECOMMENDATION (simple rule-based)
    let recommendedCrop = CROP_NAME;
    let reason = `Based on ${season} season and location ${location}, ${CROP_NAME} is suitable.`;

    if (season === "kharif") {
      recommendedCrop = "Rice";
      reason = "Kharif season usually suits Rice due to monsoon rainfall.";
    } else if (season === "rabi") {
      recommendedCrop = "Wheat";
      reason = "Rabi season suits Wheat in most north Indian regions.";
    } else if (season === "zaid") {
      recommendedCrop = "Maize";
      reason = "Zaid season can be good for Maize as an intercrop.";
    }

    const recommendation = {
      crop: recommendedCrop,
      reason,
    };

    // 3) PRICE ESTIMATION
    const basePrice = cropInfo.basePrice;
    // Adjust with weather (very rough logic)
    let priceFactor = 1;

    if (weather.rainChance > 70) priceFactor += 0.05; // small hike
    if (weather.rainChance < 20) priceFactor -= 0.05;

    const expectedPrice = Math.round(basePrice * priceFactor);
    const minPrice = Math.round(expectedPrice * 0.95);
    const maxPrice = Math.round(expectedPrice * 1.1);

    const price = {
      expectedPrice,
      minPrice,
      maxPrice,
      note: "This is a rough estimate based on season and basic weather.",
    };

    // 4) YIELD PREDICTION
    const perAcreYield = cropInfo.yieldPerAcre;
    const expectedYield = perAcreYield * AREA;

    const yieldData = {
      expectedYield,
      perAcre: perAcreYield,
      comment: `Yield estimated from typical values for ${CROP_NAME} in ${season} season.`,
    };

    // 5) FERTILIZER PLAN
    const fertilizer = {
      npk: cropInfo.npk,
      schedule:
        "Apply 50% Nitrogen + full Phosphorus & Potassium at sowing, remaining Nitrogen at tillering & flowering.",
      tips:
        "Use organic manure along with chemical fertilizers. Do not over-irrigate after fertilizer use.",
    };

    // 6) PROFIT ESTIMATION
    const expectedRevenue = expectedYield * expectedPrice;
    const totalCost = AREA * 12000; // simple assumption: 12k / acre cost
    const profitAmount = expectedRevenue - totalCost;
    const profitPerAcre = profitAmount / AREA;

    const profitEstimate = {
      totalCost,
      expectedRevenue,
      profit: profitAmount,
      profitPerAcre,
    };

    // 7) RISK ANALYSIS
    let level = "Low";
    let message = "Conditions look stable. Normal risk.";

    if (weather.rainChance > 80 || weather.windSpeed > 10) {
      level = "High";
      message =
        "High cloud cover / wind detected. Monitor for storm or heavy rainfall warnings.";
    } else if (weather.rainChance < 15 && weather.humidity < 30) {
      level = "Medium";
      message = "Dry conditions. Irrigation planning is important.";
    }

    const risk = { level, message };

    // FINAL RESPONSE
    res.json({
      weather,
      recommendation,
      price,
      yieldData,
      fertilizer,
      profitEstimate,
      risk,
    });
  } catch (err) {
    console.error("Advisor analyze error:", err.response?.data || err.message);
    return res.status(500).json({
      message: "Failed to analyze farm data",
      error: err.response?.data || err.message,
    });
  }
});

module.exports = router;
