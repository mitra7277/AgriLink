import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function EditCrop() {
  const { id } = useParams(); // crop ID from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    location: "",
  });

  // Load existing crop data
  useEffect(() => {
    const fetchCrop = async () => {
      try {
        const res = await api.get("/crops");
        const crop = res.data.find((c) => c._id === id);

        if (crop) {
          setForm({
            name: crop.name,
            price: crop.price,
            quantity: crop.quantity,
            location: crop.location,
          });
        }
      } catch (err) {
        console.log("Error loading crop", err);
      }
    };

    fetchCrop();
  }, [id]);

  // Update crop
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/crops/${id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Crop updated successfully!");
      navigate("/my-crops");
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Failed to update crop.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit Crop 📝</h2>

      <div style={{ maxWidth: 400 }}>
        <label>Name:</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />

        <label>Price (₹):</label>
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />

        <label>Quantity:</label>
        <input
          type="number"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />

        <label>Location:</label>
        <input
          type="text"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />

        <button
          onClick={handleUpdate}
          style={{
            padding: "8px 12px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
