import WeatherCard from "../components/WeatherCard";

export default function FarmerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        padding: 20,
        minHeight: "100vh",
        background: "#f1f8e9", // light green bg
      }}
    >
      {/* Top section: title + welcome */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>👨‍🌾 Farmer Dashboard</h2>
          <p style={{ marginTop: 8, color: "#555" }}>
            Welcome {user?.name || "Farmer"}, manage your crops, requests and insights here.
          </p>
        </div>

        {/* Weather card */}
        <div>
          <WeatherCard city="Bihar" />
        </div>
      </div>

      {/* Main grid: stats + actions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 30,
        }}
      >
        {/* Quick stat cards (static for now, just UI) */}
        <DashboardCard title="Total Crops" value="—" subtitle="View in My Crops" />
        <DashboardCard title="Pending Requests" value="—" subtitle="Check Farmer Requests" />
        <DashboardCard title="AI Suggestions" value="Active" subtitle="Try AI Crop & Price tools" />
        <DashboardCard title="Marketplace" value="Live" subtitle="Browse active crops" />
      </div>

      {/* Two column layout: Quick actions + Info */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.5fr",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        {/* Quick Actions */}
        <div
          style={{
            background: "white",
            borderRadius: 12,
            padding: 16,
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ marginTop: 0 }}>⚡ Quick Actions</h3>
          <ul style={{ paddingLeft: 18, marginTop: 10, color: "#444", lineHeight: 1.6 }}>
            <li>➕ Go to <b>Add Crop</b> to list a new crop.</li>
            <li>🌾 Open <b>My Crops</b> to edit or delete your existing listings.</li>
            <li>📥 Check <b>Farmer Requests</b> to approve or reject buyer interest.</li>
            <li>🤖 Use <b>AI Crop Suggestion</b> to plan the next season crop.</li>
            <li>💹 Use <b>Price Estimator</b> to estimate crop selling price.</li>
            <li>📊 Visit <b>Farmer Analytics</b> to see charts and stats.</li>
          </ul>
        </div>

        {/* Info / Tips panel */}
        <div
          style={{
            background: "#e8f5e9",
            borderRadius: 12,
            padding: 16,
            border: "1px solid #c5e1a5",
          }}
        >
          <h3 style={{ marginTop: 0 }}>🌱 Smart Farming Tips</h3>
          <p style={{ color: "#444", fontSize: 14, marginBottom: 8 }}>
            Use AgriLink features to improve your planning:
          </p>
          <ul style={{ paddingLeft: 18, lineHeight: 1.6, fontSize: 14, color: "#455a64" }}>
            <li>
              Compare <b>AI Crop Suggestion</b> with your local soil and rainfall condition.
            </li>
            <li>
              Before accepting large orders, use <b>Price Estimator</b> to estimate revenue.
            </li>
            <li>
              Regularly check <b>Farmer Analytics</b> to see which crops perform better.
            </li>
            <li>
              Track weather daily and schedule irrigation & fertilizer accordingly.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({ title, value, subtitle }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 12,
        padding: 16,
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        borderLeft: "5px solid #2e7d32",
      }}
    >
      <p style={{ margin: 0, fontSize: 14, color: "#777" }}>{title}</p>
      <h2 style={{ margin: "6px 0 4px 0", color: "#1b5e20" }}>{value}</h2>
      <p style={{ margin: 0, fontSize: 13, color: "#555" }}>{subtitle}</p>
    </div>
  );
}
