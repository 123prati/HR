import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AzureKeyCredential } from '@azure/core-auth';
import { OpenAIClient } from '@azure/openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const apiKey = process.env.AZURE_OPENAI_API_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

let client: OpenAIClient | null = null;
if (endpoint && apiKey) {
  client = new OpenAIClient(endpoint, new AzureKeyCredential(apiKey));
}

app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body as { message: string; history: Array<{ role: string; content: string }> };

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ reply: 'Invalid request payload.' });
  }

  const systemPrompt = `You are an HR assistant scoped to leave, payroll, benefits, and company policies. Answer politely and clearly. If the question is outside HR topics, redirect the user back to HR help. Do not impersonate any person.`;

  if (!client || !deployment) {
    return res.json({ reply: 'I am a demo HR assistant. Please ask about leave, payroll, benefits, or policies.' });
  }

  try {
    const chatHistory = [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: message },
    ];

    const response = await client.getChatCompletions(deployment, {
      messages: chatHistory,
      maxTokens: 500,
    });

    const reply = response.choices?.[0]?.message?.content?.trim() ??
      'I could not generate a response right now. Please try again.';

    return res.json({ reply });
  } catch (error) {
    console.error('Azure OpenAI error:', error);
    return res.json({ reply: 'I could not reach the HR assistant right now. Please try again later.' });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
