import { useState, useEffect } from "react";
import api from "../services/api";

export default function WeatherCard({ city = "Delhi" }) {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadWeather = async () => {
      try {
        const res = await api.get(`/weather/${city}`);
        setWeather(res.data);
      } catch (err) {
        setError("Failed to load weather");
        console.log("Weather error:", err);
      }
    };

    loadWeather();
  }, [city]);

  if (error) return <p>{error}</p>;
  if (!weather) return <p>Loading weather…</p>;

  return (
    <div
      style={{
        background: "#e3f2fd",
        padding: 15,
        borderRadius: 10,
        maxWidth: 300,
      }}
    >
      <h3>🌤 Weather in {weather.city}</h3>
      <p><b>Temperature:</b> {weather.temp}°C</p>
      <p><b>Feels Like:</b> {weather.feelsLike}°C</p>
      <p><b>Humidity:</b> {weather.humidity}%</p>
      <p><b>Wind:</b> {weather.windSpeed} m/s</p>
      <p><b>Condition:</b> {weather.condition}</p>
      <p><b>Rain Chance:</b> {weather.rainChance}%</p>
    </div>
  );
}
