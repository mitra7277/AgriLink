import { useState } from "react";
import api from "../services/api";

export default function FertilizerAdvisor() {
  const [crop, setCrop] = useState("");
  const [soil, setSoil] = useState("");
  const [age, setAge] = useState("");
  const [result, setResult] = useState(null);

  const getAdvice = async () => {
    const res = await api.post("/fertilizer/recommend", {
      crop,
      soil,
      plantAge: age,
    });
    setResult(res.data);
  };

  return (
    <div style={{ maxWidth: 450, margin: "40px auto" }}>
      <h2>🌱 Fertilizer Advisor</h2>

      <input placeholder="Crop Name" onChange={(e) => setCrop(e.target.value)} />
      <input placeholder="Soil Type" onChange={(e) => setSoil(e.target.value)} />
      <input placeholder="Plant Age (days)" onChange={(e) => setAge(e.target.value)} />

      <button
        onClick={getAdvice}
        style={{ marginTop: 12, padding: 10, background: "green", color: "white" }}
      >
        Get Recommendation
      </button>

      {result && (
        <div style={{ marginTop: 20, padding: 16, background: "#e8f5e9", borderRadius: 10 }}>
          <h3>Fertilizer Plan</h3>
          <p><b>Crop:</b> {result.crop}</p>
          <p><b>Soil:</b> {result.soil}</p>
          <p><b>Recommended Fertilizer:</b> {result.fertilizer}</p>
          <p><b>Schedule:</b> {result.schedule}</p>
        </div>
      )}
    </div>
  );
}
