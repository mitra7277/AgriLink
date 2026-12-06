import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdvisorHistory() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const res = await api.get("/reports/my");
      setReports(res.data.reports);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        📘 My Advisor Reports
      </h1>

      {reports.length === 0 && (
        <p className="text-gray-500">No reports yet. Run Smart Advisor first.</p>
      )}

      <div className="space-y-4">
        {reports.map((r) => (
          <div
            key={r._id}
            className="bg-white rounded-2xl shadow p-5 border border-green-100"
          >
            <h3 className="font-bold text-green-700 text-lg">
              🌾 {r.crop} — {r.location}
            </h3>
            <p className="text-gray-600 text-sm">
              Date: {new Date(r.createdAt).toLocaleString()}
            </p>

            <div className="mt-3 text-sm space-y-1">
              <p><b>Temp:</b> {r.weather.temp}°C</p>
              <p><b>Yield:</b> {r.yieldData.expectedYield} quintal</p>
              <p><b>Profit:</b> ₹{Math.round(r.profitEstimate.profit)}</p>
              <p><b>Risk:</b> {r.risk.level}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
