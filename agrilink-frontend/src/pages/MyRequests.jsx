// src/pages/MyRequests.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/requests/my");   // ✔ Correct API
      setRequests(data);
    } catch (err) {
      console.error("Error loading buyer requests:", err);
      alert("Failed to load your requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="pt-24 px-6 md:px-16 pb-20 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold text-green-700 mb-8">
        My Requests 📦
      </h1>

      {/* Loading skeleton */}
      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && requests.length === 0 && (
        <p className="text-center text-gray-600 text-lg mt-10">
          You haven't made any requests yet.
        </p>
      )}

      {/* Requests list */}
      {!loading && requests.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white rounded-2xl shadow p-5 flex flex-col justify-between"
            >
              {/* Product image */}
              <img
                src={
                  req.product?.images?.[0]?.url ||
                  "https://source.unsplash.com/400x300/?farm"
                }
                className="w-full h-40 object-cover rounded-xl mb-3"
              />

              {/* Product title */}
              <h2 className="font-bold text-lg">{req.product?.title}</h2>
              <p className="text-gray-600 text-sm">{req.product?.cropType}</p>

              <p className="text-green-700 font-semibold mt-2">
                ₹ {req.product?.pricePerUnit} / {req.product?.quantity.unit}
              </p>

              <p className="text-gray-500 text-xs mt-1">
                Qty: {req.product?.quantity.value} {req.product?.quantity.unit}
              </p>

              {/* Farmer Info */}
              <h3 className="mt-4 font-semibold text-green-700">Farmer</h3>
              <p className="text-gray-700 text-sm">👨‍🌾 {req.farmer?.name}</p>
              <p className="text-gray-700 text-sm">📞 {req.farmer?.phone}</p>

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

              {/* Status notes */}
              {req.status === "accepted" && (
                <p className="mt-2 text-sm text-green-600">
                  ✔ Farmer accepted your request!
                </p>
              )}

              {req.status === "rejected" && (
                <p className="mt-2 text-sm text-red-600">
                  ✘ Farmer rejected your request.
                </p>
              )}

              {/* Chat Button */}
              <button
                onClick={() =>
                  window.location.href = `/chat/${req._id}_${req.farmer._id}_${req.buyer._id}`
                }
                className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg shadow hover:bg-green-700"
              >
                💬 Chat with Farmer
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
