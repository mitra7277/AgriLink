import express from "express";
import multer from "multer";
import axios from "axios";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/disease/scan
router.post("/scan", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // Python ML API call (your model server)
    const pythonRes = await axios.post(
      "http://localhost:8000/predict/disease",
      req.file.buffer,
      {
        headers: {
          "Content-Type": "application/octet-stream",
        },
      }
    );

    res.json(pythonRes.data);

  } catch (err) {
    console.error("Disease API error:", err.message);
    res.status(500).json({ message: "AI service failed" });
  }
});

export default router;
