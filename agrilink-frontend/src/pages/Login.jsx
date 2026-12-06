import { useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.post("/auth/login", { phone, password });

      login(data); // Save token + user to Context + localStorage

      alert("Login Successful!");
      navigate("/"); // Go to homepage
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-gradient-to-br from-green-500 to-lime-400 p-4">

      <div className="bg-white/20 backdrop-blur-xl shadow-2xl border border-white/30
                      p-10 rounded-3xl w-full max-w-md animate-fadeIn">

        <h1 className="text-4xl font-extrabold text-white text-center drop-shadow-lg">
          AgriLink Login 🌱
        </h1>

        <p className="text-white/80 text-center mt-2">
          Grow smart. Farm smarter.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-6">

          {/* PHONE */}
          <div>
            <label className="text-white font-semibold">Phone Number</label>
            <input
              type="text"
              required
              className="w-full p-3 mt-1 rounded-xl bg-white/70
                         focus:bg-white shadow-inner outline-none"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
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

          <button
            type="submit"
            className="w-full py-3 text-lg rounded-xl text-white font-bold
                       bg-gradient-to-r from-green-700 to-lime-500
                       hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            Login
          </button>

        </form>

        <p className="text-white text-center mt-5">
          New here?{" "}
          <span
            onClick={() => navigate("/register")}

            className="font-bold underline cursor-pointer"
          >
            Create an account
          </span>
        </p>

      </div>
    </div>
  );
}
