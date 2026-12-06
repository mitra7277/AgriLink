import express from "express";
import multer from "multer";
import axios from "axios";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// AI Disease Check Route
router.post("/disease", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const pythonRes = await axios.post(
      "http://localhost:8000/predict/disease",
      req.file.buffer,
      {
        headers: {
          "Content-Type": "application/octet-stream"
        }
      }
    );

    return res.json(pythonRes.data);

  } catch (err) {
    console.error("AI Disease Error:", err.message);
    return res.status(500).json({ message: "AI service failed" });
  }
});

export default router;
