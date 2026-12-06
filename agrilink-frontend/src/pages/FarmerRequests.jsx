// src/pages/FarmerRequests.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function FarmerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/requests/farmer");
      setRequests(data);
    } catch (err) {
      console.error("Error loading farmer requests:", err);
      alert("Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Correct new-style update function
  const updateStatus = async (id, status) => {
    try {
      await api.patch("/requests/update-status", {
        requestId: id,
        status: status,
      });

      loadRequests();
    } catch (err) {
      console.error("Error updating request:", err);
      alert("Failed to update request");
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="pt-24 px-6 md:px-16 pb-20 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold text-green-700 mb-8">
        Buyer Requests 📩
      </h1>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && requests.length === 0 && (
        <p className="text-center text-gray-600 text-lg mt-10">
          No buyer requests yet.
        </p>
      )}

      {/* Requests Grid */}
      {!loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white rounded-2xl shadow p-5 flex flex-col justify-between"
            >
              {/* Crop Info */}
              <div>
                <img
                  src={req.product?.images?.[0]?.url || "https://source.unsplash.com/400x300/?crop"}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />

                <h2 className="font-bold text-lg">{req.product?.title}</h2>
                <p className="text-gray-600 text-sm">{req.product?.cropType}</p>

                {/* Buyer Info */}
                <h3 className="mt-4 font-semibold text-green-700">Buyer Details</h3>
                <p className="text-sm text-gray-700 mt-1">
                  👤 {req.buyer?.name}
                </p>
                <p className="text-sm text-gray-700">
                  📞 {req.buyer?.phone}
                </p>

                {/* Status */}
                <p className="mt-3 text-sm">
                  Status:{" "}
                  <span
                    className={
                      req.status === "accepted"
                        ? "text-green-600 font-bold"
                        : req.status === "rejected"
                        ? "text-red-600 font-bold"
                        : "text-yellow-600 font-bold"
                    }
                  >
                    {req.status.toUpperCase()}
                  </span>
                </p>
              </div>

              {/* Accept / Reject Buttons */}
              {req.status === "pending" && (
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => updateStatus(req._id, "accepted")}
                    className="flex-1 bg-green-600 text-white py-2 rounded-xl hover:bg-green-700"
                  >
                    ✔ Accept
                  </button>

                  <button
                    onClick={() => updateStatus(req._id, "rejected")}
                    className="flex-1 bg-red-500 text-white py-2 rounded-xl hover:bg-red-600"
                  >
                    ✘ Reject
                  </button>
                </div>
              )}

              {req.status !== "pending" && (
                <p className="mt-4 text-center text-sm text-gray-500">
                  Request is {req.status}.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
