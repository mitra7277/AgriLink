/* eslint-disable no-unused-vars */
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("farmer");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/signup", {
        name,
        email,
        role,
        password,
      });

      alert("Signup Successful!");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Signup Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-gradient-to-br from-green-500 to-lime-400 p-4">

      {/* Glassmorphism Card */}
      <div className="bg-white/20 backdrop-blur-xl shadow-2xl border border-white/30
                      p-10 rounded-3xl w-full max-w-md animate-fadeIn">

        <h1 className="text-4xl font-extrabold text-white text-center drop-shadow-lg">
          Create Account 🌱
        </h1>

        <p className="text-white/80 text-center mt-2">
          Join AgriLink — Smarter way to grow.
        </p>

        <form onSubmit={handleSignup} className="mt-8 space-y-6">

          {/* Name */}
          <div>
            <label className="text-white font-semibold">Full Name</label>
            <input
              type="text"
              required
              className="w-full p-3 mt-1 rounded-xl bg-white/70 
                         focus:bg-white shadow-inner outline-none"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-white font-semibold">Email</label>
            <input
              type="email"
              required
              className="w-full p-3 mt-1 rounded-xl bg-white/70 
                         focus:bg-white shadow-inner outline-none"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-white font-semibold">Role</label>
            <select
              className="w-full p-3 mt-1 rounded-xl bg-white/70 
                        focus:bg-white shadow-inner outline-none"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="farmer">Farmer</option>
              <option value="buyer">Buyer</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label className="text-white font-semibold">Password</label>
            <input
              type="password"
              required
              className="w-full p-3 mt-1 rounded-xl bg-white/70 
                         focus:bg-white shadow-inner outline-none"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 text-lg rounded-xl text-white font-bold
                       bg-gradient-to-r from-green-700 to-lime-500
                       hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            Signup
          </button>
        </form>

        {/* Login Link */}
        <p className="text-white text-center mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="font-bold underline cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}
