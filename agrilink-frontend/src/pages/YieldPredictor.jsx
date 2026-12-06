import { useState } from "react";
import api from "../services/api";

export default function YieldPredictor() {
  const [crop, setCrop] = useState("");
  const [area, setArea] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [fertilizer, setFertilizer] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/yield/predict", {
        crop,
        area,
        rainfall,
        fertilizer,
      });

      setResult(res.data);
    } catch (err) {
      alert("Prediction failed ❌");
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>🌾 Crop Yield Predictor</h2>

      <form
        onSubmit={handlePredict}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginTop: 20,
        }}
      >
        <input
          placeholder="Crop Name"
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
        />

        <input
          placeholder="Farm Area (in acres)"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />

        <input
          placeholder="Rainfall (mm)"
          value={rainfall}
          onChange={(e) => setRainfall(e.target.value)}
        />

        <input
          placeholder="Fertilizer Used (kg)"
          value={fertilizer}
          onChange={(e) => setFertilizer(e.target.value)}
        />

        <button
          style={{
            padding: 10,
            background: "green",
            color: "white",
            cursor: "pointer",
            borderRadius: 6,
            border: "none",
          }}
        >
          {loading ? "Predicting..." : "Predict Yield"}
        </button>
      </form>

      {result && (
        <div
          style={{
            marginTop: 20,
            padding: 15,
            background: "#e8f5e9",
            borderRadius: 10,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>📊 Prediction Result</h3>
          <p>
            <b>Estimated Yield:</b> {result.yield} kg
          </p>
          <p>
            <b>Estimated Profit:</b> ₹{result.profit}
          </p>
        </div>
      )}
    </div>
  );
}
