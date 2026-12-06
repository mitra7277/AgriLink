import { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

export default function FarmerAnalytics() {
  const [stats, setStats] = useState({
    totalCrops: 0,
    totalRequests: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [cropChart, setCropChart] = useState([]);
  const [reqChart, setReqChart] = useState([]);

  // ⛳ STEP 1 — Load Analytics Function (useCallback FIX)
  const loadAnalytics = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      // 1️⃣ Fetch farmer crops
      const cropRes = await api.get("/crops", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const user = JSON.parse(localStorage.getItem("user"));
      const myCrops = cropRes.data.filter(c => c.farmer._id === user.id);

      // 2️⃣ Fetch farmer requests
      const reqRes = await api.get("/requests/farmer", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStats({
        totalCrops: myCrops.length,
        totalRequests: reqRes.data.length,
        pending: reqRes.data.filter(r => r.status === "pending").length,
        approved: reqRes.data.filter(r => r.status === "approved").length,
        rejected: reqRes.data.filter(r => r.status === "rejected").length,
      });

      // Crop Bar chart data
      setCropChart(
        myCrops.map(c => ({
          name: c.name,
          quantity: c.quantity,
        }))
      );

      // Requests Pie chart data
      setReqChart([
        { name: "Pending", value: reqRes.data.filter(r => r.status === "pending").length },
        { name: "Approved", value: reqRes.data.filter(r => r.status === "approved").length },
        { name: "Rejected", value: reqRes.data.filter(r => r.status === "rejected").length },
      ]);

    } catch (err) {
      console.log("Analytics Load Error", err);
    }
  }, []);

  // ⛳ STEP 2 — useEffect (NO ESLint ERROR)
  

useEffect(() => {
  const fetchData = async () => {
    await loadAnalytics(); // 👉 NO ESLint warning now
  };

  fetchData();
}, [loadAnalytics]);

  const COLORS = ["#fbc02d", "#66bb6a", "#ef5350"];

  return (
    <div style={{ padding: 20 }}>
      <h2>📊 Farmer Analytics Dashboard</h2>

      {/* Stats Section */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div style={boxStyle}>
          <h3>{stats.totalCrops}</h3>
          <p>Total Crops</p>
        </div>

        <div style={boxStyle}>
          <h3>{stats.totalRequests}</h3>
          <p>Total Requests</p>
        </div>

        <div style={boxStyle}>
          <h3>{stats.pending}</h3>
          <p>Pending</p>
        </div>

        <div style={boxStyle}>
          <h3>{stats.approved}</h3>
          <p>Approved</p>
        </div>

        <div style={boxStyle}>
          <h3>{stats.rejected}</h3>
          <p>Rejected</p>
        </div>
      </div>

      {/* Crop Quantity Chart */}
      <h3 style={{ marginTop: 40 }}>🌾 Crop Production Chart</h3>
      <BarChart
        width={600}
        height={300}
        data={cropChart}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="quantity" fill="#4caf50" />
      </BarChart>

      {/* Request Status Chart */}
      <h3 style={{ marginTop: 40 }}>📨 Request Status Distribution</h3>
      <PieChart width={400} height={300}>
        <Pie
          data={reqChart}
          cx={200}
          cy={150}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {reqChart.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

// Card box style
const boxStyle = {
  padding: 20,
  background: "#fff",
  borderRadius: 10,
  border: "1px solid #ddd",
  textAlign: "center",
  width: 140,
};
