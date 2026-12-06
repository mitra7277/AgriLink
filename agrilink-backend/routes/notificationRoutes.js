const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const auth = require("../middleware/auth");

// Get notifications for logged-in user
router.get("/", auth, async (req, res) => {
  const notes = await Notification.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(notes);
});

// Mark all notifications as read
router.put("/read", auth, async (req, res) => {
  await Notification.updateMany({ userId: req.user.id }, { read: true });
  res.json({ message: "All notifications marked as read" });
});

module.exports = router;
