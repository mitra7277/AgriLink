exports.predictYield = async (req, res) => {
  try {
    const { crop, area, rainfall, fertilizer } = req.body;

    // Simple yield prediction model
    const estimatedYield =
      Number(area) * 120 +
      Number(rainfall) * 0.4 +
      Number(fertilizer) * 1.5;

    const profit = estimatedYield * 20;

    res.json({
      yield: Math.round(estimatedYield),
      profit: Math.round(profit),
    });

  } catch (err) {
    res.status(500).json({ message: "Prediction failed", error: err });
  }
};
