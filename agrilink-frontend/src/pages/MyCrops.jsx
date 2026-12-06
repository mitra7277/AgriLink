// src/pages/MyCrops.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function MyCrops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMyCrops = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/products/my");
      setCrops(data);
    } catch (err) {
      console.error("Error loading my crops:", err);
      alert("Failed to load your crops");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this crop?")) return;

    try {
      await api.delete(`/products/${id}`);
      setCrops((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete crop");
    }
  };

  useEffect(() => {
    loadMyCrops();
  }, []);

  return (
    <div className="pt-24 px-6 md:px-16 pb-20 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-green-700">My Crops 🌾</h1>
        <button
          onClick={loadMyCrops}
          className="px-4 py-2 rounded-xl bg-green-600 text-white text-sm shadow hover:bg-green-700"
        >
          Refresh
        </button>
      </div>

      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-52 bg-gray-200 rounded-xl animate-pulse"></div>
          ))}
        </div>
      )}

      {!loading && crops.length === 0 && (
        <p className="text-gray-500 text-center mt-10">
          You haven&apos;t listed any crops yet.  
          Go to <span className="font-semibold text-green-700">Add Crop</span> to list one.
        </p>
      )}

      {!loading && crops.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {crops.map((crop) => (
            <div
              key={crop._id}
              className="bg-white rounded-xl shadow p-4 flex flex-col justify-between"
            >
              <div>
                <img
                  src={crop.images?.[0]?.url || "https://source.unsplash.com/400x300/?crop"}
                  className="rounded-lg h-36 w-full object-cover mb-3"
                />

                <h2 className="font-bold text-lg">{crop.title}</h2>
                <p className="text-gray-600 text-sm">{crop.cropType}</p>

                <p className="text-green-700 font-semibold mt-2">
                  ₹ {crop.pricePerUnit} / {crop.quantity.unit}
                </p>

                <p className="text-gray-500 text-xs mt-1">
                  Qty: {crop.quantity.value} {crop.quantity.unit}
                </p>

                <p className="text-gray-500 text-xs mt-1">
                  📍 {crop.location?.village}, {crop.location?.district}
                </p>
              </div>

              <div className="flex justify-between mt-4 gap-2">
                <button
                  className="flex-1 py-2 rounded-lg text-xs font-semibold
                             border border-green-600 text-green-700 hover:bg-green-50"
                  disabled
                >
                  Edit (coming soon)
                </button>

                <button
                  className="flex-1 py-2 rounded-lg text-xs font-semibold
                             bg-red-500 text-white hover:bg-red-600"
                  onClick={() => handleDelete(crop._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
