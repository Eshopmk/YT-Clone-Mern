import dotenv from "dotenv";
dotenv.config();
import connectDB from "../lib/db.js";
import User from "../models/User.js";
import Channel from "../models/Channel.js";
import Video from "../models/Video.js";
import Comment from "../models/Comment.js";
import bcrypt from "bcryptjs";

const run = async () => {
  await connectDB();
  await Promise.all([User.deleteMany({}), Channel.deleteMany({}), Video.deleteMany({}), Comment.deleteMany({})]);

  const pwd = await bcrypt.hash("password123", 10);
  const user = await User.create({
    username: "JohnDoe",
    email: "john@example.com",
    password: pwd,
    avatar: "https://picsum.photos/seed/john/100/100"
  });

  const channel = await Channel.create({
    channelName: "Code with John",
    owner: user._id,
    description: "Coding tutorials and tech reviews.",
    channelBanner: "https://picsum.photos/seed/banner/1200/280",
    subscribers: 5200
  });

  const video1 = await Video.create({
    title: "Learn React in 30 Minutes",
    thumbnailUrl: "https://picsum.photos/seed/react30/600/340",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "A quick tutorial to get started with React.",
    channelId: channel._id,
    uploader: user._id,
    views: 15200,
    likes: 1023,
    dislikes: 45,
    category: "Education"
  });

  await Comment.create({
    videoId: video1._id,
    userId: user._id,
    text: "Great video! Very helpful."
  });

  await Video.create({
    title: "Node.js API Crash Course",
    thumbnailUrl: "https://picsum.photos/seed/nodeapi/600/340",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Build a REST API using Express.",
    channelId: channel._id,
    uploader: user._id,
    views: 8800,
    likes: 500,
    dislikes: 20,
    category: "Education"
  });

  console.log("Seeded successfully");
  process.exit(0);
};

run().catch((e) => { console.error(e); process.exit(1); });
