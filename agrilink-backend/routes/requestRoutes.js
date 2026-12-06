import express from "express";
import Request from "../models/Request.js";
import Crop from "../models/Crop.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// 📌 Create buyer request to farmer
router.post("/", auth, async (req, res) => {
  try {
    const { cropId, quantity, message } = req.body;

    const crop = await Crop.findById(cropId);
    if (!crop) return res.status(404).json({ message: "Crop not found" });

    const request = await Request.create({
      crop: cropId,
      buyer: req.user.id,
      farmer: crop.farmer,
      quantity,
      message
    });

    res.json(request);
  } catch (err) {
    console.error("Create request error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 Get all received requests (Farmer)
router.get("/farmer", auth, async (req, res) => {
  try {
    const requests = await Request.find({ farmer: req.user.id })
      .populate("buyer", "name phone")
      .populate("crop", "name price");

    res.json(requests);
  } catch (err) {
    console.error("Farmer request error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 Get all sent requests (Buyer)
router.get("/buyer", auth, async (req, res) => {
  try {
    const requests = await Request.find({ buyer: req.user.id })
      .populate("crop", "name price")
      .populate("farmer", "name phone");

    res.json(requests);
  } catch (err) {
    console.error("Buyer request error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 Update request status: accepted or rejected
router.put("/:id", auth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.farmer.toString() !== req.user.id)
      return res.status(401).json({ message: "Unauthorized" });

    request.status = req.body.status;
    await request.save();

    res.json(request);
  } catch (err) {
    console.error("Update request error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
