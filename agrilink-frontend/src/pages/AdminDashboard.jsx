// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    try {
      setLoading(true);

      const [statRes, usersRes, prodRes, reqRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/users"),
        api.get("/admin/products"),
        api.get("/admin/requests"),
      ]);

      setStats(statRes.data);
      setUsers(usersRes.data);
      setProducts(prodRes.data);
      setRequests(reqRes.data);
    } catch (err) {
      console.error("Admin load error:", err);
      alert("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      alert("Delete failed!");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/admin/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert("Delete failed!");
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  if (loading) {
    return (
      <div className="pt-28 text-center text-gray-500">Loading admin panel…</div>
    );
  }

  return (
    <div className="pt-28 px-6 md:px-20 pb-20 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Admin Dashboard ⚙️
      </h1>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Card>
          <h3 className="text-lg text-gray-500">Total Users</h3>
          <p className="text-4xl font-bold text-green-700">
            {stats?.totalUsers}
          </p>
        </Card>

        <Card>
          <h3 className="text-lg text-gray-500">Total Products</h3>
          <p className="text-4xl font-bold text-green-700">
            {stats?.totalProducts}
          </p>
        </Card>

        <Card>
          <h3 className="text-lg text-gray-500">Requests</h3>
          <p className="text-4xl font-bold text-green-700">
            {stats?.totalRequests}
          </p>
        </Card>
      </div>

      {/* USERS TABLE */}
      <Section title="Users">
        <table className="w-full text-sm">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Role</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b">
                <td className="p-2">{u.name}</td>
                <td className="p-2">{u.phone}</td>
                <td className="p-2 capitalize">{u.role}</td>

                <td className="p-2">
                  <button
                    onClick={() => deleteUser(u._id)}
                    className="text-red-600 font-semibold hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* PRODUCTS TABLE */}
      <Section title="Products">
        <table className="w-full text-sm">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2">Title</th>
              <th className="p-2">Crop</th>
              <th className="p-2">Price</th>
              <th className="p-2">Farmer</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b">
                <td className="p-2">{p.title}</td>
                <td className="p-2">{p.cropType}</td>
                <td className="p-2">₹{p.pricePerUnit}</td>
                <td className="p-2">{p.owner?.name}</td>

                <td className="p-2">
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="text-red-600 font-semibold hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* REQUESTS TABLE */}
      <Section title="Requests">
        <table className="w-full text-sm">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-2">Product</th>
              <th className="p-2">Buyer</th>
              <th className="p-2">Farmer</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((r) => (
              <tr key={r._id} className="border-b">
                <td className="p-2">{r.product?.title}</td>
                <td className="p-2">{r.buyer?.name}</td>
                <td className="p-2">{r.farmer?.name}</td>
                <td className="p-2">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </div>
  );
}

function Card({ children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow border border-green-100 text-center">
      {children}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-10 border border-green-100">
      <h2 className="text-xl font-bold text-green-700 mb-4">{title}</h2>
      {children}
    </div>
  );
}
