// server/src/routes/comments.js
import express from "express";
import Comment from "../models/Comment.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// Get comments for a video (public)
router.get("/:videoId", async (req, res) => {
  try {
    const comments = await Comment.find({ video: req.params.videoId }).populate("user", "username").sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    console.error("Error fetching comments:", err);
    res.status(500).json({ message: "Error fetching comments" });
  }
});

// Post a comment (protected)
router.post("/:videoId", authMiddleware, async (req, res) => {
  try {
    const comment = new Comment({
      text: req.body.text,
      video: req.params.videoId,
      user: req.user.id,
    });
    await comment.save();
    res.status(201).json(await comment.populate("user", "username"));
  } catch (err) {
    console.error("Error posting comment:", err);
    res.status(500).json({ message: "Error posting comment" });
  }
});

export default router;
