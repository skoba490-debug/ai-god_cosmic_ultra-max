import express from "express";
import fetch from "node-fetch";
import path from "path";

const app = express();
app.use(express.json());
app.use(express.static("public"));

/* 🔐 ВСТАВЬ API-KEY OPENAI ЗДЕСЬ */
const OPENAI_API_KEY = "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";

/* ---------- GPT API ---------- */
app.post("/api/chat", async (req, res) => {
  try {
    const { message, lang } = req.body;

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Ты умный AI GOD COSMIC, отвечай подробно и понятно." },
          { role: "user", content: message }
        ]
      })
    });

    const data = await r.json();
    res.json({ reply: data.choices[0].message.content });

  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "GPT error" });
  }
});

app.listen(3000, () => console.log("🔥 AI GOD COSMIC ULTIMATE запущен"));