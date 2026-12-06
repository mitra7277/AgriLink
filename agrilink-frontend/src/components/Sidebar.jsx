import { Link } from "react-router-dom";
import { useState } from "react";

export default function Sidebar({ user }) {
  const [open, setOpen] = useState(true);

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)]
                  bg-gradient-to-b from-green-700 to-emerald-800
                  text-white shadow-xl transition-all duration-300
                  overflow-hidden
                  ${open ? "w-60" : "w-16"}`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="absolute -right-3 top-4 w-6 h-6 rounded-full
                   bg-green-900 text-xs flex items-center justify-center
                   shadow-lg"
      >
        {open ? "<" : ">"}
      </button>

      {/* User Info */}
      <div className="px-4 pt-4 pb-2 border-b border-white/20">
        <p className="text-sm text-white/80">{user?.role || "Guest"}</p>
        <p className="text-lg font-semibold truncate">
          {user?.name || "User"}
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="mt-4 space-y-1 text-sm">

        <SidebarLink to="/" icon="🏠" label="Home" open={open} />
        <SidebarLink to="/dashboard" icon="📊" label="Dashboard" open={open} />
        <SidebarLink to="/marketplace" icon="🛒" label="Marketplace" open={open} />

        {/* Farmer Routes */}
        {user?.role === "farmer" && (
          <>
            <SidebarLink to="/add-crop" icon="➕" label="Add Crop" open={open} />
            <SidebarLink to="/my-crops" icon="🌾" label="My Crops" open={open} />
            <SidebarLink to="/farmer-requests" icon="📥" label="Requests" open={open} />
            <SidebarLink to="/disease-check" icon="🌿" label="Disease Check" open={open} />
            <SidebarLink to="/smart-advisor" icon="🧠" label="Smart AI Advisor" open={open} />
          </>
        )}

        {/* Buyer Routes */}
        {user?.role === "buyer" && (
          <SidebarLink to="/my-requests" icon="📦" label="My Requests" open={open} />
        )}
      </nav>
    </aside>
  );
}

function SidebarLink({ to, icon, label, open }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 mx-2 px-3 py-2 rounded-xl
                 hover:bg-white/10 transition text-white/90"
    >
      <span className="text-lg">{icon}</span>
      {open && <span>{label}</span>}
    </Link>
  );
}
