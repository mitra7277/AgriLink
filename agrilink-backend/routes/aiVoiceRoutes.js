const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/voice", async (req, res) => {
  try {
    const { question } = req.body;

    // Simple AI logic (you can replace with real OpenAI later)
    let answer = "";

    if (question.toLowerCase().includes("weather")) {
      answer = "Aaj mausam halka sa badal chhaya hai. Baarish ki sambhavna kam hai.";
    } 
    else if (question.toLowerCase().includes("price")) {
      answer = "Is hafte gehu ka mandi price lagbhag ₹2050 per quintal hai.";
    }
    else if (question.toLowerCase().includes("fertilizer")) {
      answer = "NPK 10-26-26 ka istemaal is fasal ke liye behtar rahega.";
    }
    else {
      answer = "Aapka question samajh gaya. Krishi sambandhit aur prashn puch sakte hain!";
    }

    res.json({ answer });

  } catch (err) {
    res.status(500).json({ answer: "Error processing your request." });
  }
});

module.exports = router;
