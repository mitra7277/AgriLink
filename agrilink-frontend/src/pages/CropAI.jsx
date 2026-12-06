import { useState } from "react";
import api from "../services/api";

export default function CropAI() {
  const [inputs, setInputs] = useState({
    soil: "",
    rainfall: "",
    temperature: "",
    season: ""
  });

  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    const res = await api.post("/recommend", inputs);
    setResult(res.data.recommendedCrop);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🌾 AI Crop Recommendation</h2>

      <label>Soil Type:</label>
      <select
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
        onChange={(e) => setInputs({ ...inputs, soil: e.target.value })}
      >
        <option value="">Select</option>
        <option value="clay">Clay</option>
        <option value="sandy">Sandy</option>
        <option value="loamy">Loamy</option>
        <option value="black">Black</option>
        <option value="red">Red</option>
        <option value="alluvial">Alluvial</option>
      </select>

      <label>Rainfall (mm):</label>
      <input
        type="number"
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
        onChange={(e) => setInputs({ ...inputs, rainfall: Number(e.target.value) })}
      />

      <label>Temperature (°C):</label>
      <input
        type="number"
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
        onChange={(e) => setInputs({ ...inputs, temperature: Number(e.target.value) })}
      />

      <label>Season:</label>
      <select
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
        onChange={(e) => setInputs({ ...inputs, season: e.target.value })}
      >
        <option value="">Select</option>
        <option value="kharif">Kharif</option>
        <option value="rabi">Rabi</option>
        <option value="summer">Summer</option>
      </select>

      <button
        onClick={handleSubmit}
        style={{
          padding: "8px 12px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
        }}
      >
        Recommend Crop
      </button>

      {result && (
        <div style={{ marginTop: 20, padding: 15, background: "#e8f5e9" }}>
          <h3>🌱 Recommended Crop: {result}</h3>
        </div>
      )}
    </div>
  );
}
