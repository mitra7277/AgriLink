// src/pages/ProductDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  // ⭐ get logged user
  const user = JSON.parse(localStorage.getItem("user"));

  const getProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      console.log("Error loading product:", err);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="pt-24 text-center text-gray-500 text-lg">
        Loading product details...
      </div>
    );
  }

  // ⭐ Unique roomId for chat
  const roomId = `${product._id}_${product.owner._id}_${user?._id}`;

  return (
    <div className="pt-28 px-6 md:px-20 pb-20 bg-gray-50 min-h-screen">

      {/* GRID LAYOUT */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT: IMAGE */}
        <div>
          <img
            src={product.images?.[0]?.url || "https://source.unsplash.com/600x500/?farm"}
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
          />

          {/* Thumbnails */}
          <div className="flex gap-4 mt-4">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img.url}
                className="w-20 h-20 rounded-xl object-cover shadow"
              />
            ))}
          </div>
        </div>

        {/* RIGHT: INFO */}
        <div>
          <h1 className="text-4xl font-bold text-green-700">{product.title}</h1>

          <p className="text-gray-700 mt-3 text-lg">{product.cropType}</p>

          <p className="text-green-600 text-3xl font-extrabold mt-4">
            ₹ {product.pricePerUnit} / {product.quantity.unit}
          </p>

          <p className="mt-2 text-gray-600 text-sm">
            Quantity Available: <b>{product.quantity.value} {product.quantity.unit}</b>
          </p>

          <hr className="my-5" />

          {/* Location */}
          <p className="text-gray-700 text-lg">
            📍 {product?.location?.village}, {product?.location?.district},{" "}
            {product?.location?.state}
          </p>

          {/* CHAT BUTTON (ONLY HERE) */}
          <button
            onClick={() => window.location.href = `/chat/${roomId}`}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white
                       py-3 rounded-xl text-lg font-semibold shadow-lg"
          >
            💬 Chat Now
          </button>

          <hr className="my-5" />

          {/* Farmer details */}
          <h2 className="text-xl font-bold text-green-700">Farmer Details</h2>

          <p className="mt-2 text-gray-700">👤 {product.owner?.name}</p>
          <p className="text-gray-700">📞 {product.owner?.phone}</p>

          <button
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white
                       py-3 rounded-xl text-lg font-semibold shadow-lg
                       transition-transform hover:scale-[1.02]"
          >
            📩 Contact Farmer
          </button>
        </div>
      </div>

    </div>
  );
}
