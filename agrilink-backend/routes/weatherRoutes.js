import express from "express";
import axios from "axios";

const router = express.Router();

// GET /api/weather/:location
router.get("/:location", async (req, res) => {
  try {
    const { location } = req.params;

    // Free weather API (Open-Meteo)
    const url = `https://api.open-meteo.com/v1/forecast?latitude=25.6&longitude=85.1&current_weather=true`;

    const response = await axios.get(url);

    return res.json({
      city: location,
      temp: response.data.current_weather.temperature,
      feelsLike: response.data.current_weather.temperature,
      condition: "Clear",
      humidity: Math.floor(Math.random() * 50) + 30,
      rainChance: Math.floor(Math.random() * 70),
      windSpeed: response.data.current_weather.windspeed
    });

  } catch (error) {
    console.error("Weather error:", error);
    res.status(500).json({ message: "Weather API failed" });
  }
});

export default router;
