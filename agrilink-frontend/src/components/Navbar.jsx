import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(localStorage.getItem("user")) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50
                    bg-white/70 backdrop-blur-md
                    border-b border-white/60 shadow-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3
                      flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl">🌿</span>
          <span className="text-2xl font-extrabold text-green-700 tracking-wide">
            AgriLink
          </span>
        </Link>

        {/* NAV LINKS */}
        <ul className="hidden md:flex gap-6 text-sm md:text-base font-semibold text-gray-700">

          <li>
            <Link className="hover:text-green-700" to="/">Home</Link>
          </li>

          <li>
            <Link className="hover:text-green-700" to="/marketplace">
              Marketplace
            </Link>
          </li>

          {/* Farmer Routes */}
          {user?.role === "farmer" && (
            <>
              <li><Link className="hover:text-green-700" to="/add-crop">Add Crop</Link></li>
              <li><Link className="hover:text-green-700" to="/my-crops">My Crops</Link></li>
              <li><Link className="hover:text-green-700" to="/farmer-requests">Requests</Link></li>
              <li><Link className="hover:text-green-700" to="/smart-advisor">Smart AI Advisor</Link></li>
            </>
          )}

          {/* Buyer Routes */}
          {user?.role === "buyer" && (
            <li><Link className="hover:text-green-700" to="/my-requests">My Requests</Link></li>
          )}

          {/* Admin Routes */}
          {user?.role === "admin" && (
            <li><Link className="hover:text-green-700" to="/admin">Admin Dashboard</Link></li>
          )}

        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* Profile — show for EVERY logged user */}
          {user && (
            <Link
              to={
                user.role === "farmer"
                  ? "/farmer-profile"
                  : user.role === "buyer"
                  ? "/buyer-profile"
                  : "/admin"
              }
              className="hidden sm:inline text-sm text-gray-700 font-semibold hover:text-green-700"
            >
              👤 {user.name}
            </Link>
          )}

          {/* LOGIN / LOGOUT */}
          {token ? (
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-xs md:text-sm rounded-xl
                         bg-red-500 text-white shadow
                         hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1.5 text-xs md:text-sm rounded-xl
                         bg-green-600 text-white shadow
                         hover:bg-green-700 transition"
            >
              Login
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}
