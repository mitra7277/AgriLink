// src/pages/BuyerProfile.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function BuyerProfile() {
  const [buyer, setBuyer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    district: "",
    state: "",
    interests: "",
    budgetRange: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);

      const { data } = await api.get("/auth/me");

      setBuyer(data);
      setForm({
        name: data.name || "",
        phone: data.phone || "",
        email: data.email || "",
        district: data.location?.district || "",
        state: data.location?.state || "",
        interests: data.interests || "",
        budgetRange: data.budgetRange || "",
      });
    } catch (err) {
      console.error("Profile load failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    try {
      const { data } = await api.put("/auth/update-buyer", form);

      alert("Profile updated successfully!");

      localStorage.setItem("user", JSON.stringify(data.user));
      setBuyer(data.user);
      setEditing(false);
    } catch (err) {
      alert("Update failed");
      console.error(err);
    }
  };

  if (loading) {
    return <div className="pt-28 text-center text-gray-500">Loading profile…</div>;
  }

  return (
    <div className="pt-28 px-6 md:px-20 pb-20 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-6">Buyer Profile 👤</h1>

      <div className="bg-white p-6 rounded-xl shadow-lg border border-green-100">

        {/* PROFILE FIELDS */}
        <div className="grid md:grid-cols-2 gap-6">

          <Field label="Full Name">
            <input
              className="input"
              disabled={!editing}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>

          <Field label="Phone Number">
            <input
              className="input"
              disabled={!editing}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </Field>

          <Field label="Email (Optional)">
            <input
              className="input"
              disabled={!editing}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>

          <Field label="State">
            <input
              className="input"
              disabled={!editing}
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
            />
          </Field>

          <Field label="District">
            <input
              className="input"
              disabled={!editing}
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
            />
          </Field>

          <Field label="Crop Interests">
            <input
              className="input"
              disabled={!editing}
              placeholder="Example: Wheat, Rice, Potato"
              value={form.interests}
              onChange={(e) => setForm({ ...form, interests: e.target.value })}
            />
          </Field>

          <Field label="Budget Range (optional)">
            <input
              className="input"
              disabled={!editing}
              placeholder="Example: ₹5000 - ₹50,000"
              value={form.budgetRange}
              onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
            />
          </Field>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-4 mt-6">

          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="px-5 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700"
            >
              Edit Profile
            </button>
          ) : (
            <>
              <button
                onClick={() => setEditing(false)}
                className="px-5 py-2 bg-gray-400 text-white rounded-xl shadow hover:bg-gray-500"
              >
                Cancel
              </button>

              <button
                onClick={updateProfile}
                className="px-5 py-2 bg-green-700 text-white rounded-xl shadow hover:bg-green-800"
              >
                Save Changes
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {children}
    </div>
  );
}
