const express = require("express");
const Groq = require("groq-sdk");
const SYSTEM_PROMPT = require("../config/systemPrompt");
const { pool } = require("../config/db");

const router = express.Router();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = "openai/gpt-oss-120b";

// Chat: AI se jawab lo aur database mein save karo
router.post("/", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter your symptoms." });
    }
    if (message.length > 2000) {
      return res.status(400).json({ error: "Message cannot exceed 2000 characters." });
    }

    const past = Array.isArray(history)
      ? history
          .filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string")
          .slice(-10)
          .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }))
      : [];

    const response = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...past,
        { role: "user", content: message.trim() }
      ],
      temperature: 0.4,
      max_completion_tokens: 1200
    });

    const reply = response.choices[0]?.message?.content;
    if (!reply) throw new Error("Empty AI response");

    // History save karo (fail ho to bhi chat chalti rahe)
    try {
      await pool.query(
        "INSERT INTO chat_history (user_id, user_message, ai_reply) VALUES ($1, $2, $3)",
        [req.user.id, message.trim(), reply]
      );
    } catch (dbError) {
      console.error("History save failed:", dbError.message);
    }

    res.json({ success: true, reply });
  } catch (err) {
    console.error("AI error:", err.message);
    res.status(500).json({ error: "AI service is temporarily unavailable. Please try again." });
  }
});

// Is user ki pichhli 50 searches
router.get("/history", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, user_message, ai_reply, created_at
       FROM chat_history
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [req.user.id]
    );
    res.json({ history: result.rows });
  } catch (err) {
    console.error("History load failed:", err.message);
    res.status(500).json({ error: "Could not load history." });
  }
});

// Is user ki saari history delete karo
router.delete("/history", async (req, res) => {
  try {
    await pool.query("DELETE FROM chat_history WHERE user_id = $1", [req.user.id]);
    res.json({ success: true });
  } catch (err) {
    console.error("History delete failed:", err.message);
    res.status(500).json({ error: "Could not delete history." });
  }
});

module.exports = router;