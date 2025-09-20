// server/src/routes/videos.js
import express from "express";
import Video from "../models/Video.js";
import Comment from "../models/Comment.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// Get all videos (public)
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== "All" ? { category } : {};
    const videos = await Video.find(filter).populate("channelId", "channelName subscribers");
    res.json(videos);
  } catch (err) {
    console.error("Error fetching videos:", err);
    res.status(500).json({ message: "Error fetching videos" });
  }
});

// Get single video by ID and its comments (public)
router.get("/:id", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id).populate("channelId", "channelName subscribers");
    if (!video) return res.status(404).json({ message: "Video not found" });

    const comments = await Comment.find({ video: video._id }).populate("user", "username").sort({ createdAt: -1 });
    res.json({ video, comments });
  } catch (err) {
    console.error("Error fetching video:", err);
    res.status(500).json({ message: "Error fetching video" });
  }
});

// Like a video (protected)
router.post("/:id/like", authMiddleware, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });
    video.likes = (video.likes || 0) + 1;
    await video.save();
    res.json(video);
  } catch (err) {
    console.error("Error liking video:", err);
    res.status(500).json({ message: "Error liking video" });
  }
});

// Dislike a video (protected)
router.post("/:id/dislike", authMiddleware, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });
    video.dislikes = (video.dislikes || 0) + 1;
    await video.save();
    res.json(video);
  } catch (err) {
    console.error("Error disliking video:", err);
    res.status(500).json({ message: "Error disliking video" });
  }
});

// Add a comment to a video (protected)
router.post("/:id/comments", authMiddleware, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    const comment = await Comment.create({
      video: video._id,
      user: req.user.id,
      text: req.body.text,
    });

    res.status(201).json(await comment.populate("user", "username"));
  } catch (err) {
    console.error("Error adding comment:", err);
    res.status(500).json({ message: "Error adding comment" });
  }
});

export default router;
