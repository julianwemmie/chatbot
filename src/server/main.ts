import express from "express";
import ViteExpress from "vite-express";
import dotenv from 'dotenv'

import Anthropic from "@anthropic-ai/sdk";

dotenv.config()

const app = express();
app.use(express.json())

const anthropic = new Anthropic();

app.get("/hello", async (_, res) => {
  const msg = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1000,
    messages: [
      {
        role: "user",
        content: "What should I search for to find the latest developments in renewable energy?"
      }
    ]
  });
  console.log(msg);
  if (msg.content[0].type === 'text') {
    res.json(msg.content[0].text)
  }
  res.json(msg);
});

app.post('/chat', async (req, res) => {
  const { content } = req.body
    const msg = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1000,
    messages: content
  });
  res.json(msg)
})

ViteExpress.listen(app, 3000, () =>
  console.log(`Server is listening on port 3000...`),
);
