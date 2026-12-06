/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard() {
  // ----- Dummy data (baad me API se replace kar sakte ho) -----
  const [overview, setOverview] = useState({
    totalCrops: 18,
    totalRequests: 42,
    confirmedDeals: 15,
    totalEarnings: 78500,
  });

  const monthlyEarnings = [
    { month: "Jan", earnings: 8000 },
    { month: "Feb", earnings: 12000 },
    { month: "Mar", earnings: 10500 },
    { month: "Apr", earnings: 15000 },
    { month: "May", earnings: 18000 },
    { month: "Jun", earnings: 15000 },
  ];

  const cropDemand = [
    { crop: "Wheat", requests: 18 },
    { crop: "Rice", requests: 25 },
    { crop: "Corn", requests: 10 },
    { crop: "Potato", requests: 14 },
  ];

  const cropShare = [
    { name: "Wheat", value: 35 },
    { name: "Rice", value: 30 },
    { name: "Corn", value: 20 },
    { name: "Potato", value: 15 },
  ];

  const COLORS = ["#16a34a", "#22c55e", "#84cc16", "#65a30d"];

  // Yahan baad me backend API se real data fetch kar sakte ho
  // useEffect(() => { ... }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-lime-50 to-amber-50 p-4 md:p-8">
      {/* Top Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-800 tracking-tight">
          👨‍🌾 Farmer Analytics Dashboard
        </h1>
        <p className="text-emerald-700/80 mt-2">
          Live overview of your crops, requests, and earnings on AgriLink.
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Crops Listed"
            value={overview.totalCrops}
            chip="Active Listings"
            icon="🌾"
            gradient="from-emerald-500 to-lime-500"
          />
          <StatCard
            label="Buyer Requests"
            value={overview.totalRequests}
            chip="Last 30 days"
            icon="📩"
            gradient="from-sky-500 to-emerald-400"
          />
          <StatCard
            label="Confirmed Deals"
            value={overview.confirmedDeals}
            chip="Successful"
            icon="🤝"
            gradient="from-amber-500 to-orange-500"
          />
          <StatCard
            label="Total Earnings (₹)"
            value={overview.totalEarnings.toLocaleString("en-IN")}
            chip="Estimated"
            icon="💰"
            gradient="from-fuchsia-500 to-rose-500"
          />
        </div>

        {/* BIG CHARTS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Earnings Over Time */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-5 md:p-6 border border-emerald-100">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-emerald-800">
                  📈 Monthly Earnings
                </h2>
                <p className="text-sm text-emerald-600">
                  Track how your earnings grow month by month.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                Last 6 Months
              </span>
            </div>

            <div className="h-64 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyEarnings}>
                  <defs>
                    <linearGradient id="earnings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "1px solid #d1fae5",
                    }}
                    formatter={(value) => [`₹${value}`, "Earnings"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="earnings"
                    stroke="#16a34a"
                    strokeWidth={3}
                    fill="url(#earnings)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie – Crop Share */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-5 md:p-6 border border-lime-100">
            <h2 className="text-lg md:text-xl font-bold text-emerald-800 mb-1">
              🥧 Crop Share
            </h2>
            <p className="text-sm text-emerald-600 mb-4">
              Distribution of your crops published on marketplace.
            </p>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cropShare}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={45}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {cropShare.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "1px solid #facc15",
                    }}
                    formatter={(value, name) => [`${value}%`, name]}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    formatter={(value) => (
                      <span className="text-xs md:text-sm text-emerald-700">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* SECOND ROW: Crop demand + recent activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bar Chart – Crop Demand */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-5 md:p-6 border border-emerald-100">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg md:text-xl font-bold text-emerald-800">
                📊 Buyer Demand by Crop
              </h2>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-lime-50 text-lime-700 border border-lime-100">
                Based on Requests
              </span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cropDemand} barSize={35}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="crop" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "1px solid #bbf7d0",
                    }}
                    formatter={(value) => [`${value} requests`, "Requests"]}
                  />
                  <Bar
                    dataKey="requests"
                    radius={[10, 10, 0, 0]}
                    fill="#16a34a"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-5 md:p-6 border border-emerald-100">
            <h2 className="text-lg md:text-xl font-bold text-emerald-800 mb-3">
              🔔 Recent Activity
            </h2>

            <ul className="space-y-3 text-sm">
              <ActivityItem
                title="New request received for 50kg Wheat"
                time="5 min ago"
              />
              <ActivityItem
                title="Buyer confirmed deal for Rice (100kg)"
                time="30 min ago"
              />
              <ActivityItem
                title="You updated price for Potato"
                time="2 hours ago"
              />
              <ActivityItem
                title="New buyer joined from Patna"
                time="4 hours ago"
              />
            </ul>

            <button className="mt-4 w-full text-sm font-semibold text-emerald-700 hover:text-emerald-900 underline underline-offset-4">
              View all notifications →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Small components ---------- */

function StatCard({ label, value, chip, icon, gradient }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl shadow-lg bg-gradient-to-br ${gradient} text-white p-4 md:p-5`}
    >
      <div className="absolute -right-6 -top-6 w-20 h-20 bg-white/10 rounded-full blur-xl" />
      <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-black/10 rounded-full blur-2xl" />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-white/80">
            {label}
          </p>
          <p className="mt-2 text-2xl md:text-3xl font-extrabold">{value}</p>
          <span className="mt-3 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-white/20 backdrop-blur-sm">
            {chip}
          </span>
        </div>
        <div className="text-4xl md:text-5xl drop-shadow-md">{icon}</div>
      </div>
    </div>
  );
}

function ActivityItem({ title, time }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0" />
      <div>
        <p className="text-emerald-900">{title}</p>
        <p className="text-xs text-emerald-500 mt-0.5">{time}</p>
      </div>
    </li>
  );
}
