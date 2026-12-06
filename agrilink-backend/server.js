import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import morgan from "morgan";

dotenv.config();

// ROUTES
import authRoutes from "./routes/authRoutes.js";
import cropRoutes from "./routes/cropRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import priceRoutes from "./routes/priceRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import diseaseRoutes from "./routes/diseaseRoutes.js";
import yieldRoutes from "./routes/yieldRoutes.js";
import fertilizerRoutes from "./routes/fertilizerRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// DB CONNECT
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully ✅"))
  .catch((err) => console.log("MongoDB Error ❌", err));

// ROUTES PREFIX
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

app.get("/", (req, res) => {
  res.send("AgriLink Backend Running 🚀");
});

// START
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
