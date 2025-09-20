import { Router } from "express";
import Video from "../models/Video.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { q } = req.query;
    const query = q ? { title: { $regex: q, $options: "i" } } : {};
    const results = await Video.find(query).sort({ createdAt: -1 }).limit(50).lean();
    res.json(results);
  } catch (e) { next(e); }
});

export default router;
