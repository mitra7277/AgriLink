// src/pages/FarmerProfile.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function FarmerProfile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    name: "",
    state: "",
    district: "",
    village: "",
    pincode: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/auth/me");
      setUser(data);

      setForm({
        name: data.name,
        state: data.location?.state || "",
        district: data.location?.district || "",
        village: data.location?.village || "",
        pincode: data.location?.pincode || "",
      });
    } catch (err) {
      console.log("Profile error:", err);
      alert("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);

      const { data } = await api.put("/auth/update", {
        name: form.name,
        location: {
          state: form.state,
          district: form.district,
          village: form.village,
          pincode: form.pincode,
        },
      });

      setUser(data);
      alert("Profile updated!");
    } catch (err) {
      alert("Update failed");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="pt-28 text-center text-gray-500">Loading profile…</div>
    );
  }

  return (
    <div className="pt-28 px-6 md:px-20 pb-20 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold text-green-700 mb-8">
        Farmer Profile 👨‍🌾
      </h1>

      <div className="bg-white p-6 rounded-xl shadow border border-green-100 max-w-xl">

        {/* NAME */}
        <form onSubmit={updateProfile} className="space-y-5">

          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Full Name
            </label>
            <input
              className="w-full border rounded-lg p-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* PHONE (READ ONLY) */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Phone Number
            </label>
            <input
              className="w-full border rounded-lg p-2 bg-gray-100"
              value={user.phone}
              readOnly
            />
          </div>

          {/* LOCATION */}
          <h2 className="text-xl font-semibold text-green-700 mt-6">
            Location Details 📍
          </h2>

          <div>
            <label className="block text-gray-700 mb-1">State</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">District</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Village</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form.village}
              onChange={(e) => setForm({ ...form, village: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Pincode</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            />
          </div>

          <button
            disabled={saving}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-lg shadow"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
