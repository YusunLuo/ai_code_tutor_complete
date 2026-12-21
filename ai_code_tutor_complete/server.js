import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*' }));
app.use(express.json({ limit: '100kb' }));
app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'AI Code Tutor API' }));

app.post('/api/analyze', async (req, res) => {
  const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  if (!code) return res.status(400).json({ error: 'Please provide Python code to analyse.' });
  if (code.length > 12000) return res.status(413).json({ error: 'Please keep the submitted code under 12,000 characters.' });
  if (!process.env.DEEPSEEK_API_KEY) return res.status(500).json({ error: 'The AI service has not been configured by the site administrator.' });

  try {
    const upstream = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-flash',
        stream: false,
        messages: [
          {
            role: 'system',
            content: `You are a patient Python programming tutor for beginners. Review the student's code carefully. Identify likely errors and, where possible, the line number and error type. Explain why each issue occurs and the relevant Python knowledge point in simple language. Give progressive hints rather than immediately rewriting the entire solution. If the code appears correct, say so while suggesting what the student should test. Do not claim to have executed the code. Be encouraging. Format the response with clear headings: Overall feedback, Issues to review, Knowledge points, and Hints.`
          },
          { role: 'user', content: `Please review this Python code:\n\n${code}` }
        ]
      })
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = payload?.error?.message || `DeepSeek returned HTTP ${upstream.status}.`;
      return res.status(502).json({ error: message });
    }
    const feedback = payload?.choices?.[0]?.message?.content;
    if (!feedback) return res.status(502).json({ error: 'The AI service returned an empty response. Please try again.' });
    return res.json({ feedback });
  } catch (_error) {
    return res.status(502).json({ error: 'Could not reach the AI service. Please try again later.' });
  }
});

app.listen(PORT, () => console.log(`AI Code Tutor API listening on port ${PORT}`));
