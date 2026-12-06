/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import ProductSlider from "../components/ProductSlider";

export default function Marketplace() {
  const [crops, setCrops] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      const res = await api.get("/crops");
      setCrops(res.data);
    } catch (error) {
      console.log("Error fetching crops:", error);
    }
  };

  const sendRequest = async (cropId) => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/requests/send",
        { cropId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Purchase Request Sent!");
    } catch (err) {
      alert("Failed to send request");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-8">

      {/* BIG TITLE */}
      <h1 className="text-5xl font-extrabold text-green-800 mb-12 text-center drop-shadow-sm">
        🌾 Fresh Marketplace
      </h1>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">

        {crops.map((crop) => (
          <div
            key={crop._id}
            className="rounded-3xl shadow-xl bg-white/70 backdrop-blur-lg 
                       hover:-translate-y-2 transition-all duration-300 
                       overflow-hidden border border-green-200"
          >

            {/* IMAGE SLIDER */}
            <ProductSlider
              images={[
                crop.image && crop.image.length > 5
                  ? crop.image
                  : "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",

                "https://source.unsplash.com/featured/?farm",
                "https://source.unsplash.com/featured/?agriculture",
              ]}
            />

            {/* CARD BODY */}
            <div className="p-5 space-y-2">

              <h3 className="text-2xl font-bold text-green-800">{crop.name}</h3>

              <p className="text-gray-700">
                Quantity: <b>{crop.quantity} kg</b>
              </p>

              <p className="text-gray-700">
                Price: <b>₹{crop.price}</b>
              </p>

              <p className="text-gray-500 text-sm">
                Location: {crop.location || "N/A"}
              </p>

              <p className="text-gray-500 text-sm">
                Farmer: <b>{crop.farmer?.name}</b>
              </p>

              <span className="inline-block mt-2 px-3 py-1 bg-green-600 
                               text-white text-sm rounded-full shadow">
                Available
              </span>

              {/* BUY BUTTON */}
              <button
                onClick={() => sendRequest(crop._id)}
                className="w-full mt-4 bg-gradient-to-r from-green-600 to-lime-500 
                           text-white py-2 rounded-xl font-semibold shadow-md 
                           hover:scale-105 transition"
              >
                Request to Buy
              </button>

              {/* CHAT */}
              <button
                onClick={() => navigate(`/chat/${crop._id}`)}
                className="w-full mt-2 bg-green-700 text-white py-2 rounded-xl 
                           font-semibold shadow hover:scale-105 transition"
              >
                Chat with Farmer
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
