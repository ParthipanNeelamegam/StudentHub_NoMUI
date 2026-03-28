const express = require('express');
const router  = express.Router();
const Groq    = require('groq-sdk');

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

// POST /api/ai/chat  — main chatbot endpoint
router.post('/chat', async (req, res) => {
  const { message, history = [] } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });

  // Build messages array with history for multi-turn
  const messages = [
    {
      role:    'system',
      content: 'You are a friendly study assistant for 2nd year engineering students at Vellalar College. ' +
               'Give clear, practical answers. Use short examples where helpful. Keep replies concise.'
    },
    ...history.map(h => ({ role: h.role, content: h.content })),
    { role: 'user', content: message }
  ];

  const response = await client.chat.completions.create({
    model:      'llama-3.3-70b-versatile',   // fast & free on Groq
    max_tokens: 600,
    messages
  });

  res.json({ reply: response.choices[0].message.content });
});

module.exports = router;