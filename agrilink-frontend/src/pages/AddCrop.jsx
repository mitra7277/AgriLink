// src/pages/AddCrop.jsx
import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AddCrop() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    cropType: "",
    description: "",
    quantityValue: "",
    quantityUnit: "kg",
    pricePerUnit: "",
    state: "",
    district: "",
    village: "",
    pincode: "",
    imageUrl: "",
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
      await api.post("/products", {
        title: form.title,
        cropType: form.cropType,
        description: form.description,
        quantity: {
          value: Number(form.quantityValue),
          unit: form.quantityUnit,
        },
        pricePerUnit: Number(form.pricePerUnit),
        location: {
          state: form.state,
          district: form.district,
          village: form.village,
          pincode: form.pincode,
        },
        images: form.imageUrl
          ? [{ url: form.imageUrl }]
          : [],
      });

      alert("Crop listed successfully! 🎉");
      navigate("/marketplace");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add crop");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 md:px-16 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Add New Crop 🌾
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-6 md:p-8 grid md:grid-cols-2 gap-6"
      >
        {/* LEFT SIDE */}
        <div className="space-y-4">
          <div>
            <label className="font-semibold text-gray-700">Title</label>
            <input
              className="w-full border p-2.5 rounded-lg mt-1"
              name="title"
              placeholder="e.g. Fresh Organic Wheat"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Crop Type</label>
            <select
              className="w-full border p-2.5 rounded-lg mt-1"
              name="cropType"
              value={form.cropType}
              onChange={handleChange}
              required
            >
              <option value="">Select crop</option>
              <option value="Wheat">Wheat</option>
              <option value="Rice">Rice</option>
              <option value="Potato">Potato</option>
              <option value="Corn">Corn</option>
              <option value="Mustard">Mustard</option>
              <option value="Tomato">Tomato</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700">Description</label>
            <textarea
              className="w-full border p-2.5 rounded-lg mt-1"
              rows={4}
              name="description"
              placeholder="Describe crop quality, variety, irrigation, etc."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                className="w-full border p-2.5 rounded-lg mt-1"
                name="quantityValue"
                placeholder="e.g. 50"
                value={form.quantityValue}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700">
                Unit
              </label>
              <select
                className="w-full border p-2.5 rounded-lg mt-1"
                name="quantityUnit"
                value={form.quantityUnit}
                onChange={handleChange}
              >
                <option value="kg">kg</option>
                <option value="quintal">quintal</option>
                <option value="ton">ton</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Price per {form.quantityUnit} (₹)
            </label>
            <input
              type="number"
              min="1"
              className="w-full border p-2.5 rounded-lg mt-1"
              name="pricePerUnit"
              placeholder="e.g. 2200"
              value={form.pricePerUnit}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* RIGHT SIDE – LOCATION & IMAGE */}
        <div className="space-y-4">
          <div>
            <label className="font-semibold text-gray-700">State</label>
            <input
              className="w-full border p-2.5 rounded-lg mt-1"
              name="state"
              placeholder="e.g. Bihar"
              value={form.state}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">District</label>
            <input
              className="w-full border p-2.5 rounded-lg mt-1"
              name="district"
              placeholder="e.g. Patna"
              value={form.district}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Village</label>
            <input
              className="w-full border p-2.5 rounded-lg mt-1"
              name="village"
              placeholder="Enter village name"
              value={form.village}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">Pincode</label>
            <input
              className="w-full border p-2.5 rounded-lg mt-1"
              name="pincode"
              placeholder="e.g. 801503"
              value={form.pincode}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Image URL (optional)
            </label>
            <input
              className="w-full border p-2.5 rounded-lg mt-1"
              name="imageUrl"
              placeholder="Paste image URL"
              value={form.imageUrl}
              onChange={handleChange}
            />
            <p className="text-xs text-gray-500 mt-1">
              Later hum proper image upload bhi add kar sakte hain.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-3 py-3 text-lg rounded-xl text-white font-bold
                       bg-gradient-to-r from-green-700 to-lime-500
                       hover:scale-105 active:scale-95 transition-transform shadow-lg
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Listing crop..." : "List Crop on AgriLink"}
          </button>
        </div>
      </form>
    </div>
  );
}
