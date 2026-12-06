import express from "express";
import Chat from "../models/Chat.js";
import Message from "../models/Message.js";

const router = express.Router();

// Create chat room
router.post("/create", async (req, res) => {
  try {
    const { user1, user2 } = req.body;

    const exists = await Chat.findOne({
      participants: { $all: [user1, user2] }
    });

    if (exists) return res.json(exists);

    const chat = await Chat.create({
      participants: [user1, user2]
    });

    res.json(chat);
  } catch (err) {
    console.error("Chat create error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get messages of a chat room
router.get("/messages/:chatId", async (req, res) => {
  try {
    const msgs = await Message.find({ roomId: req.params.chatId }).sort({ createdAt: 1 });
    res.json(msgs);
  } catch (err) {
    console.error("Message fetch error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Send message
router.post("/send", async (req, res) => {
  try {
    const { roomId, sender, text } = req.body;

    const msg = await Message.create({ roomId, sender, text });

    res.json(msg);
  } catch (err) {
    console.error("Message send error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
