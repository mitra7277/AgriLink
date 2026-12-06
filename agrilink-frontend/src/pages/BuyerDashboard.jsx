export default function BuyerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        padding: 20,
        minHeight: "100vh",
        background: "#f1f8e9", // light green agriculture background
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>🛒 Buyer Dashboard</h2>
        <p style={{ marginTop: 8, color: "#555" }}>
          Welcome {user?.name || "Buyer"}, explore marketplace and track your purchase requests.
        </p>
      </div>

      {/* Stats Summary Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 30,
        }}
      >
        <DashboardCard title="Marketplace Items" value="—" subtitle="Available crops" />
        <DashboardCard title="Pending Requests" value="—" subtitle="Waiting for approval" />
        <DashboardCard title="Approved Orders" value="—" subtitle="Farmer accepted" />
        <DashboardCard title="Rejected Orders" value="—" subtitle="Farmer declined" />
      </div>

      {/* 2 Column Layout */}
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
            <li>🛒 Browse the <b>Marketplace</b> to find fresh crops.</li>
            <li>📦 Check <b>My Requests</b> to track order progress.</li>
            <li>🤝 Negotiate with farmers after approval.</li>
            <li>💬 Future Update: Chat with farmers directly.</li>
          </ul>
        </div>

        {/* Buying Tips */}
        <div
          style={{
            background: "#e8f5e9",
            borderRadius: 12,
            padding: 16,
            border: "1px solid #c5e1a5",
          }}
        >
          <h3 style={{ marginTop: 0 }}>🌱 Smart Buying Tips</h3>
          <ul style={{ paddingLeft: 18, lineHeight: 1.6, fontSize: 14, color: "#455a64" }}>
            <li>Compare crop prices with multiple farmers to get the best deals.</li>
            <li>Always check crop quantity and location before sending a request.</li>
            <li>Monitor your request status regularly to avoid delays.</li>
            <li>Buy in bulk to reduce transportation cost (if possible).</li>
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
