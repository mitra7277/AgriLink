// src/pages/Products.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [cropType, setCropType] = useState("");
  const [state, setState] = useState("");

  const loadProducts = async () => {
    setLoading(true);

    const response = await api.get("/products", {
      params: { search, cropType, state },
    });

    setProducts(response.data);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, [search, cropType, state]);

  return (
    <div className="pt-24 px-6 md:px-16 pb-20 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Marketplace 🛒
      </h1>

      {/* FILTERS */}
      <div className="bg-white p-5 rounded-xl shadow-md grid md:grid-cols-3 gap-4 mb-8">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search crops..."
          className="border p-3 rounded-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* CROP TYPE */}
        <select
          className="border p-3 rounded-lg"
          onChange={(e) => setCropType(e.target.value)}
        >
          <option value="">Crop Type</option>
          <option value="Wheat">Wheat</option>
          <option value="Rice">Rice</option>
          <option value="Potato">Potato</option>
          <option value="Corn">Corn</option>
        </select>

        {/* STATE */}
        <select
          className="border p-3 rounded-lg"
          onChange={(e) => setState(e.target.value)}
        >
          <option value="">Select State</option>
          <option value="Bihar">Bihar</option>
          <option value="UP">Uttar Pradesh</option>
          <option value="Jharkhand">Jharkhand</option>
        </select>
      </div>

      {/* LOADING SKELETON */}
      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-52"></div>
          ))}
        </div>
      )}

      {/* PRODUCT GRID */}
      {!loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 cursor-pointer"
            >
              {/* IMAGE */}
              <img
                src={p.images?.[0]?.url || "https://source.unsplash.com/400x300/?farm"}
                className="rounded-xl h-40 w-full object-cover"
              />

              <h3 className="font-bold text-lg mt-3">{p.title}</h3>
              <p className="text-gray-600">{p.cropType}</p>

              <p className="text-green-600 font-bold mt-2">
                ₹ {p.pricePerUnit} / {p.quantity.unit}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {p.location?.district}, {p.location?.state}
              </p>
            </div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No products found 😕
        </p>
      )}
    </div>
  );
}
