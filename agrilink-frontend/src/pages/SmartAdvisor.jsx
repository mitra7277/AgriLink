/* eslint-disable no-unused-vars */
import { useState } from "react";
import api from "../services/api";

export default function SmartAdvisor() {
  const [form, setForm] = useState({
    crop: "",
    location: "",
    area: "",
    season: "rabi",
  });

  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [price, setPrice] = useState(null);
  const [yieldData, setYieldData] = useState(null);
  const [fertilizer, setFertilizer] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const location = encodeURIComponent(form.location);
      const area = Number(form.area) || 1;

      // ⭐ WEATHER
      const weatherRes = await api.get(`/weather/${location}`, { headers });

      // ⭐ CROP RECOMMENDATION
      const recRes = await api.post(
        "/recommend/crop",
        { location: form.location, season: form.season },
        { headers }
      );

      // ⭐ PRICE PREDICTION
      const priceRes = await api.post(
        "/prices/estimate",
        { crop: form.crop, location: form.location, area },
        { headers }
      );

      // ⭐ YIELD PREDICTION
      const yieldRes = await api.post(
        "/yield/predict",
        { crop: form.crop, area, season: form.season, location: form.location },
        { headers }
      );

      // ⭐ FERTILIZER PLAN
      const fertRes = await api.post(
        "/fertilizer/advice",
        {
          crop: form.crop,
          area,
          soilType: "loam",
          season: form.season,
        },
        { headers }
      );

      // ⭐ SET ALL DATA
      setWeather(weatherRes.data);
      setRecommendation(recRes.data);
      setPrice(priceRes.data);
      setYieldData(yieldRes.data);
      setFertilizer(fertRes.data);

    } catch (err) {
      console.error("SMART ADVISOR ERROR:", err);
      setError(err.response?.data?.message || "API error — please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">

        <header>
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-800">
            🌿 Smart AI Farm Advisor
          </h1>
          <p className="text-gray-600 mt-2">
            Get <b>weather, crop advice, prices, yield & fertilizer plan</b> instantly.
          </p>
        </header>

        {/* FORM */}
        <form
          onSubmit={handleAnalyze}
          className="bg-white/90 rounded-3xl shadow-xl p-6 space-y-4"
        >
          <h2 className="text-xl font-bold text-green-800">Farm Details</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Crop">
              <input
                name="crop"
                value={form.crop}
                onChange={handleChange}
                placeholder="Wheat, Rice, Maize..."
                className="input"
                required
              />
            </Field>

            <Field label="Location">
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Village or City"
                className="input"
                required
              />
            </Field>

            <Field label="Area (in acres)">
              <input
                type="number"
                name="area"
                value={form.area}
                onChange={handleChange}
                className="input"
                required
              />
            </Field>

            <Field label="Season">
              <select
                name="season"
                value={form.season}
                onChange={handleChange}
                className="input"
              >
                <option value="rabi">Rabi</option>
                <option value="kharif">Kharif</option>
                <option value="zaid">Zaid</option>
              </select>
            </Field>
          </div>

          {error && (
            <p className="text-red-600 text-sm">⚠ {error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Analyzing..." : "Run Analysis"}
          </button>
        </form>

        {/* RESULTS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">

          <ResultCard title="🌤 Weather" loading={loading}>
            {weather && (
              <div className="space-y-1 text-sm">
                <p><b>City:</b> {weather.name}</p>
                <p><b>Temp:</b> {weather.main.temp}°C</p>
                <p><b>Condition:</b> {weather.weather[0].description}</p>
                <p><b>Humidity:</b> {weather.main.humidity}%</p>
                <p><b>Wind:</b> {weather.wind.speed} m/s</p>
              </div>
            )}
          </ResultCard>

          <ResultCard title="🌾 Crop Recommendation" loading={loading}>
            {recommendation && (
              <>
                <p><b>{recommendation.crop}</b></p>
                <p className="text-gray-700 text-sm">{recommendation.reason}</p>
              </>
            )}
          </ResultCard>

          <ResultCard title="💰 Price Prediction" loading={loading}>
            {price && (
              <>
                <p><b>Expected:</b> ₹{price.expectedPrice}</p>
                <p><b>Range:</b> ₹{price.minPrice} - ₹{price.maxPrice}</p>
              </>
            )}
          </ResultCard>

          <ResultCard title="📈 Yield Prediction" loading={loading}>
            {yieldData && (
              <>
                <p><b>Total:</b> {yieldData.expectedYield} qt</p>
                <p><b>Per acre:</b> {yieldData.perAcre} qt/acre</p>
              </>
            )}
          </ResultCard>

          <ResultCard title="🧪 Fertilizer Plan" loading={loading}>
            {fertilizer && (
              <>
                <p><b>NPK:</b> {fertilizer.npk}</p>
                <p className="text-sm">{fertilizer.schedule}</p>
                <p className="text-xs text-gray-700">{fertilizer.tips}</p>
              </>
            )}
          </ResultCard>

        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}

function ResultCard({ title, loading, children }) {
  return (
    <div className="bg-white/90 rounded-3xl shadow-lg p-5 border border-green-100">
      <h3 className="text-md font-bold text-green-800 mb-2">{title}</h3>
      {loading && <p className="text-gray-500 text-sm">⏳ Loading...</p>}
      {!loading && !children && (
        <p className="text-gray-400 text-sm">Submit form to view result</p>
      )}
      {!loading && children}
    </div>
  );
}
