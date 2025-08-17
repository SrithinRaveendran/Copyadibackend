import { Text } from "../models/Text.js";

// POST /api/texts
export async function saveText(req, res) {
  try {
    const { content } = req.body;

    if (typeof content !== "string" || content.trim().length === 0) {
      return res.status(400).json({ error: "Content must be a non-empty string." });
    }
    if (content.length > 10000) {
      return res.status(413).json({ error: "Content too large (max 10,000 chars)." });
    }

    // Save the new text
    const doc = await Text.create({ content: content.trim() });

    res.status(201).json({ message: "Saved successfully", text: doc });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// GET /api/texts/latest
export async function getLatestText(_req, res) {
  try {
    const latest = await Text.findOne().sort({ createdAt: -1 });
    res.json(latest ?? { content: "" });
  } catch (_err) {
    res.status(500).json({ error: "Server error" });
  }
}

// GET /api/texts
export async function getAllTexts(_req, res) {
  try {
    const texts = await Text.find().sort({ createdAt: -1 }); // newest first
    res.json(texts);
  } catch (_err) {
    res.status(500).json({ error: "Server error" });
  }
}
