import express from "express";
import Groq from "groq-sdk";
import "dotenv/config";
const router = express.Router();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY   // đặt key trong .env
});

router.post("/chat", async (req, res) => {
    try {
        const { prompt } = req.body;
        // tránh crash
        if (!prompt || typeof prompt !== "string") {
            return res.status(400).json({ error: "Prompt không hợp lệ!" });
        }

        const response = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                { role: "system", content: "Bạn là AI chuyên gợi ý âm nhạc." },
                { role: "user", content: prompt }
            ]
        });
        const aiMessage = response?.choices?.[0]?.message?.content || "Không có phản hồi từ Groq!";
        res.json({
            reply: aiMessage,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

export default router;
