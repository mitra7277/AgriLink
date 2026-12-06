const axios = require("axios");

exports.checkDisease = async (req, res) => {
  try {
    const { imageBase64 } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ message: "Image is required" });
    }

    const HF_TOKEN = process.env.HF_TOKEN;

    const response = await axios.post(
      "https://api-inference.huggingface.co/models/AI-Lab/plant-disease-model",
      {
        inputs: `data:image/jpeg;base64,${imageBase64}`,
      },
      {
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
        },
      }
    );

    const result = response.data[0][0]; // Top result

    // Generate treatment suggestion
    const suggestions = {
      "Leaf Blight": "Spray Carbendazim 1gm/liter. Remove infected leaves.",
      "Rust": "Use Mancozeb spray. Improve field ventilation.",
      "Healthy": "No disease detected. Crop is healthy.",
    };

    res.json({
      disease: result.label,
      accuracy: result.score,
      treatment: suggestions[result.label] || "General fungicide recommended.",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "AI Error", err });
  }
};
