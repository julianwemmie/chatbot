import express from "express";
import ViteExpress from "vite-express";
import dotenv from 'dotenv'
import { anthropic } from "@ai-sdk/anthropic";
import { convertToModelMessages, streamText } from "ai";

dotenv.config()

const app = express();
app.use(express.json())

app.post('/chat', async (req, res) => {
  const { messages } = req.body;
  const result = streamText({
    model: anthropic("claude-haiku-4-5-20251001"),
    messages: await convertToModelMessages(messages),
  });
  return result.pipeUIMessageStreamToResponse(res);
});

ViteExpress.listen(app, 3000, () =>
  console.log(`Server is listening on port 3000...`),
);
