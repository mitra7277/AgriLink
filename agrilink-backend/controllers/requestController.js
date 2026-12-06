const Request = require("../models/Request");
const Crop = require("../models/Crop");
const Notification = require("../models/Notification");   // ⭐ important

// --------------------------------------------------
// ⭐ SEND REQUEST (Buyer → Farmer)
// --------------------------------------------------
exports.sendRequest = async (req, res) => {
  try {
    const { cropId } = req.body;

    const crop = await Crop.findById(cropId);
    if (!crop) return res.status(404).json({ message: "Crop not found" });

    // Create request
    const request = await Request.create({
      crop: cropId,
      buyer: req.user.id,
      farmer: crop.farmer,
    });

    // ⭐ Create notification for farmer
    await Notification.create({
      userId: crop.farmer,
      message: `New purchase request for ${crop.name}`,
    });

    res.json({ message: "Purchase Request Sent!", request });
  } catch (err) {
    res.status(500).json({ message: "Error sending request", err });
  }
};

// --------------------------------------------------
// ⭐ BUYER: View My Requests
// --------------------------------------------------
exports.myRequests = async (req, res) => {
  const reqs = await Request.find({ buyer: req.user.id }).populate("crop");
  res.json(reqs);
};

// --------------------------------------------------
// ⭐ FARMER: View All Requests for Their Crops
// --------------------------------------------------
exports.farmerRequests = async (req, res) => {
  const reqs = await Request.find({ farmer: req.user.id })
    .populate("crop buyer");

  res.json(reqs);
};
exports.updateRequestStatus = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body; // "approved" or "rejected"

    const request = await Request.findById(requestId).populate("crop");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // Only farmer can update his own requests
    if (request.farmer.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Update status
    request.status = status;
    await request.save();

    // ⭐ BUYER NOTIFICATION
    await Notification.create({
      userId: request.buyer,
      message: `Your request for ${request.crop.name} was ${status}`,
    });

    res.json({ message: `Request ${status}`, request });

  } catch (err) {
    res.status(500).json({ message: "Error updating request", err });
  }
};
