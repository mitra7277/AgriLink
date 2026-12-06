/* eslint-disable no-unused-vars */
import { useState } from "react";
import api from "../services/api";

export default function PriceAdvisor() {
  const [form, setForm] = useState({
    crop: "",
    quantity: "",
    season: "",
    location: "",
  });

  const [result, setResult] = useState(null);

  const handleEstimate = async () => {
    try {
      const res = await api.post("/prices/estimate", form);
      setResult(res.data);
    } catch (err) {
      alert("Failed to get price estimation");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📈 Crop Price Estimator</h2>

      <div style={{ maxWidth: 400 }}>
        <label>Crop:</label>
        <select
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          value={form.crop}
          onChange={(e) => setForm({ ...form, crop: e.target.value })}
        >
          <option value="">Select</option>
          <option value="Wheat">Wheat</option>
          <option value="Rice">Rice</option>
          <option value="Maize">Maize</option>
          <option value="Sugarcane">Sugarcane</option>
          <option value="Potato">Potato</option>
          <option value="Pulses">Pulses</option>
        </select>

        <label>Quantity (quintal):</label>
        <input
          type="number"
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        <label>Season:</label>
        <select
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          value={form.season}
          onChange={(e) => setForm({ ...form, season: e.target.value })}
        >
          <option value="">Select</option>
          <option value="kharif">Kharif</option>
          <option value="rabi">Rabi</option>
          <option value="summer">Summer</option>
        </select>

        <label>Location (District/City):</label>
        <input
          type="text"
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <button
          onClick={handleEstimate}
          style={{
            padding: "8px 12px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Estimate Price
        </button>
      </div>

      {result && (
        <div
          style={{
            marginTop: 20,
            padding: 15,
            borderRadius: 10,
            background: "#f1f8e9",
          }}
        >
          <h3>Recommended Price for {result.crop}</h3>
          <p><b>Demand:</b> {result.demand}</p>
          <p><b>Base Price per Quintal:</b> ₹{result.basePricePerUnit}</p>
          <p><b>Expected Total Price:</b> ₹{result.expectedTotalPrice}</p>
          <p>{result.message}</p>
        </div>
      )}
    </div>
  );
}
