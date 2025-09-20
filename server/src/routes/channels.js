// server/src/routes/channels.js
import express from "express";
import Channel from "../models/Channel.js";
import Video from "../models/Video.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// Get channel details and videos (public)
router.get("/:id", async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });
    const videos = await Video.find({ channelId: channel._id });
    res.json({ channel, videos });
  } catch (err) {
    console.error("Error fetching channel:", err);
    res.status(500).json({ message: "Error fetching channel" });
  }
});

// Subscribe (protected)
router.post("/:id/subscribe", authMiddleware, async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });

    const userId = req.user.id;
    if (!channel.subscribers.includes(userId)) {
      channel.subscribers.push(userId);
      await channel.save();
    }
    res.json({ subscribers: channel.subscribers.length });
  } catch (err) {
    console.error("Error subscribing:", err);
    res.status(500).json({ message: "Error subscribing" });
  }
});

// Unsubscribe (protected)
router.post("/:id/unsubscribe", authMiddleware, async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });

    channel.subscribers = channel.subscribers.filter(s => s.toString() !== req.user.id);
    await channel.save();
    res.json({ subscribers: channel.subscribers.length });
  } catch (err) {
    console.error("Error unsubscribing:", err);
    res.status(500).json({ message: "Error unsubscribing" });
  }
});

export default router;
