require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");

// ROUTES
const authRoutes = require("./routes/authRoutes");
const cropRoutes = require("./routes/cropRoutes");
const requestRoutes = require("./routes/requestRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const priceRoutes = require("./routes/priceRoutes");
const chatRoutes = require("./routes/chatRoutes");
const diseaseRoutes = require("./routes/diseaseRoutes");
const yieldRoutes = require("./routes/yieldRoutes");
const fertilizerRoutes = require("./routes/fertilizerRoutes");
const aiRoutes = require("./routes/aiRoutes");
const aiVoiceRoutes = require("./routes/aiVoiceRoutes");



const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

connectDB();

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/recommend", recommendationRoutes);
app.use("/api/prices", priceRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/disease", diseaseRoutes);
app.use("/api/yield", yieldRoutes);
app.use("/api/fertilizer", fertilizerRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/ai", aiVoiceRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("AgriLink Backend Running 🚀");
});

// START SERVER
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
