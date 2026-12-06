// routes/productRoutes.js
import express from "express";
import Product from "../models/Product.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /api/products  (Farmer adds product)
router.post("/", protect, async (req, res) => {
  try {
    const {
      title,
      cropType,
      description,
      quantity,
      pricePerUnit,
      location,
      images,
    } = req.body;

    // Only farmer or admin
    if (!["farmer", "admin"].includes(req.user.role)) {
      return res.status(403).json({ message: "Only farmers can add products" });
    }

    const product = await Product.create({
      owner: req.user._id,
      title,
      cropType,
      description,
      quantity,
      pricePerUnit,
      location,
      images,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products  (Public – all active products + filters)
router.get("/", async (req, res) => {
  try {
    const { cropType, state, district, search } = req.query;

    const filter = { isActive: true };

    if (cropType) filter.cropType = cropType;
    if (state) filter["location.state"] = state;
    if (district) filter["location.district"] = district;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, "i") },
        { cropType: new RegExp(search, "i") },
      ];
    }

    const products = await Product.find(filter)
      .populate("owner", "name phone location")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products/my  (Farmer – own listings)
router.get("/my", protect, async (req, res) => {
  try {
    const products = await Product.find({ owner: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(products);
  } catch (error) {
    console.error("My products error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH /api/products/:id  (Update product)
router.patch("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (
      product.owner.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    Object.assign(product, req.body);

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/products/:id  (Delete / deactivate)
router.delete("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (
      product.owner.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await product.deleteOne();

    res.json({ message: "Product removed" });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
