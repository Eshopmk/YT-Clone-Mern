import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  thumbnailUrl: { type: String, default: "" },
  videoUrl: { type: String, default: "" },
  description: { type: String, default: "" },
  channelId: { type: mongoose.Schema.Types.ObjectId, ref: "Channel", required: true },
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
  category: { type: String, default: "All" },
}, { timestamps: true });

export default mongoose.model("Video", videoSchema);
