import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";





// pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import AddCrop from "./pages/AddCrop";
import MyCrops from "./pages/MyCrops";
import FarmerRequests from "./pages/FarmerRequests";
import DiseaseCheck from "./pages/DiseaseCheck";
import VoiceAssistant from "./pages/VoiceAssistant";
// upar imports ke sath:
import SmartAdvisor from "./pages/SmartAdvisor";


export default function AppRouter() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gray-100">
      {/* TOP NAVBAR */}
      <Navbar />

      <div className="flex pt-16">
        {/* SIDEBAR */}
        {user && <Sidebar user={user} />}

        {/* PAGE AREA */}
        <main className={`flex-1 p-6 ${user ? "ml-16 md:ml-60" : ""}`}>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Private */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/marketplace" element={<Marketplace />} />

            {/* Farmer Pages */}
            <Route path="/add-crop" element={<AddCrop />} />
            <Route path="/my-crops" element={<MyCrops />} />
            <Route path="/farmer-requests" element={<FarmerRequests />} />
            <Route path="/disease-check" element={<DiseaseCheck />} />
            <Route path="/smart-advisor" element={<SmartAdvisor />} />
            <Route path="/advisor-history" element={<AdvisorHistory />} />
            <Route path="/voice" element={<VoiceAssistant />} />


          </Routes>
        </main>
      </div>
    </div>
  );
}
