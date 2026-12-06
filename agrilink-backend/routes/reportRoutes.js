const express = require("express");
const router = express.Router();
const AdvisorReport = require("../models/AdvisorReport");
const auth = require("../middleware/auth");

// SAVE REPORT
router.post("/save", auth, async (req, res) => {
  try {
    const report = await AdvisorReport.create({
      userId: req.user.id,
      ...req.body, // all advisor data
    });

    res.json({ success: true, report });
  } catch (err) {
    res.status(500).json({ success: false, message: "Save failed" });
  }
});

// GET ALL REPORTS OF USER
router.get("/my", auth, async (req, res) => {
  try {
    const reports = await AdvisorReport.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json({ success: true, reports });
  } catch (err) {
    res.status(500).json({ success: false, message: "Fetch failed" });
  }
});

module.exports = router;
