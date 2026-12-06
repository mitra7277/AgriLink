// controllers/cropController.js
import Crop from "../models/Crop.js";

// ADD Crop
export const addCrop = async (req, res) => {
  try {
    const { name, cropType, state, price, image } = req.body;

    const crop = await Crop.create({
      name,
      cropType,
      state,
      price,
      image,
      user: req.user._id, // Logged-in farmer
    });

    res.status(201).json(crop);
  } catch (err) {
    console.error("Add Crop Error:", err);
    res.status(500).json({ message: "Failed to add crop" });
  }
};

// GET all crops
export const getCrops = async (req, res) => {
  try {
    const crops = await Crop.find();
    res.json(crops);
  } catch (err) {
    console.error("Get Crops Error:", err);
    res.status(500).json({ message: "Failed to fetch crops" });
  }
};

// UPDATE crop
export const updateCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);

    if (!crop) {
      return res.status(404).json({ message: "Crop not found" });
    }

    if (crop.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updated = await Crop.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updated);
  } catch (err) {
    console.error("Update Crop Error:", err);
    res.status(500).json({ message: "Failed to update crop" });
  }
};

// DELETE crop
export const deleteCrop = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);

    if (!crop) {
      return res.status(404).json({ message: "Crop not found" });
    }

    if (crop.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Crop.findByIdAndDelete(req.params.id);

    res.json({ message: "Crop deleted successfully" });
  } catch (err) {
    console.error("Delete Crop Error:", err);
    res.status(500).json({ message: "Failed to delete crop" });
  }
};
