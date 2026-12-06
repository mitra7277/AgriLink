// src/pages/Register.jsx
import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "farmer",
    state: "",
    district: "",
    village: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", {
        name: form.name,
        phone: form.phone,
        email: form.email,
        password: form.password,
        role: form.role,
        location: {
          state: form.state,
          district: form.district,
          village: form.village,
          pincode: form.pincode,
        },
      });

      alert("Account created! Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-gradient-to-br from-green-400 to-lime-300 p-4">

      <div className="bg-white/20 backdrop-blur-xl shadow-2xl border border-white/30
                      p-8 md:p-10 rounded-3xl w-full max-w-2xl">

        <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center drop-shadow-lg">
          Create your AgriLink Account 🌾
        </h1>

        <p className="text-white/80 text-center mt-2">
          Join as a Farmer or Buyer and start using the marketplace.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid md:grid-cols-2 gap-5"
        >
          {/* LEFT SIDE FIELDS */}
          <div className="space-y-4">
            <div>
              <label className="text-white font-semibold">Full Name</label>
              <input
                name="name"
                required
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Phone Number</label>
              <input
                name="phone"
                required
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Email (optional)</label>
              <input
                name="email"
                type="email"
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="Enter email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Password</label>
              <input
                name="password"
                type="password"
                required
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Register As</label>
              <select
                name="role"
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                value={form.role}
                onChange={handleChange}
              >
                <option value="farmer">Farmer</option>
                <option value="buyer">Buyer</option>
              </select>
            </div>
          </div>

          {/* RIGHT SIDE – LOCATION */}
          <div className="space-y-4">
            <div>
              <label className="text-white font-semibold">State</label>
              <input
                name="state"
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="e.g. Bihar"
                value={form.state}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">District</label>
              <input
                name="district"
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="e.g. Patna"
                value={form.district}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Village / Area</label>
              <input
                name="village"
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="Enter village"
                value={form.village}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-white font-semibold">Pincode</label>
              <input
                name="pincode"
                className="w-full p-2.5 mt-1 rounded-xl bg-white/80
                           focus:bg-white shadow-inner outline-none"
                placeholder="Enter pincode"
                value={form.pincode}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 text-lg rounded-xl text-white font-bold
                         bg-gradient-to-r from-green-700 to-lime-500
                         hover:scale-105 active:scale-95 transition-transform shadow-lg
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </div>
        </form>

        <p className="text-white text-center mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="font-bold underline cursor-pointer"
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}
