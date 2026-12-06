// pages/AddProduct.jsx
import { useState } from "react";
import api from "../api/api";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [cropType, setCropType] = useState("");
  const [price, setPrice] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/products", {
      title,
      cropType,
      pricePerUnit: price,
      quantity: { value: 1, unit: "kg" },
    });

    alert("Product Added!");
  };

  return (
    <div className="max-w-md mx-auto p-5">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>

      <form onSubmit={submit} className="flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Product Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Crop Type"
          onChange={(e) => setCropType(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Price Per Unit"
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="bg-green-600 text-white p-2 rounded">
          Add Product
        </button>
      </form>
    </div>
  );
}
