// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// PUBLIC PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";

// FARMER PAGES
import AddCrop from "./pages/AddCrop";
import MyCrops from "./pages/MyCrops";
import FarmerRequests from "./pages/FarmerRequests";
import FarmerProfile from "./pages/FarmerProfile";

// BUYER PAGES
import MyRequests from "./pages/MyRequests";
import BuyerProfile from "./pages/BuyerProfile";

// COMMON PAGES
import SmartAdvisor from "./pages/SmartAdvisor";
import ChatRoom from "./pages/ChatRoom";

// ADMIN PAGE
import AdminDashboard from "./pages/AdminDashboard";

// PROTECTED ROUTE
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* ************** PUBLIC ROUTES ************** */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/marketplace" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ************** FARMER ROUTES ************** */}
        <Route
          path="/add-crop"
          element={
            <ProtectedRoute>
              <AddCrop />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-crops"
          element={
            <ProtectedRoute>
              <MyCrops />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer-requests"
          element={
            <ProtectedRoute>
              <FarmerRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer-profile"
          element={
            <ProtectedRoute>
              <FarmerProfile />
            </ProtectedRoute>
          }
        />

        {/* ************** BUYER ROUTES ************** */}
        <Route
          path="/my-requests"
          element={
            <ProtectedRoute>
              <MyRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/buyer-profile"
          element={
            <ProtectedRoute>
              <BuyerProfile />
            </ProtectedRoute>
          }
        />

        {/* ************** SMART ADVISOR ************** */}
        <Route
          path="/smart-advisor"
          element={
            <ProtectedRoute>
              <SmartAdvisor />
            </ProtectedRoute>
          }
        />

        {/* ************** CHAT SYSTEM ************** */}
        <Route
          path="/chat/:roomId"
          element={
            <ProtectedRoute>
              <ChatRoom />
            </ProtectedRoute>
          }
        />

        {/* ************** ADMIN ************** */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ************** FALLBACK ************** */}
        <Route
          path="*"
          element={
            <div className="pt-32 text-center text-gray-500 text-lg">
              Page Not Found
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
