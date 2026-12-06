const mongoose = require("mongoose");

const AdvisorReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  crop: String,
  location: String,
  area: Number,
  season: String,

  weather: Object,
  recommendation: Object,
  price: Object,
  yieldData: Object,
  fertilizer: Object,
  profitEstimate: Object,
  risk: Object,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AdvisorReport", AdvisorReportSchema);
