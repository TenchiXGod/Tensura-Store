// Vercel serverless function (Node 18+). Proxy to Gemini API.
// NOTE: You MUST set GEMINI_API_KEY in your Vercel/GitHub/Netlify secrets.
// This file should be deployed to a serverless environment, NOT the client.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import fetch from 'node-fetch';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });

  try {
    // Adapt payload according to Gemini API shape.
    const payload = req.body;

    const r = await fetch('https://gemini.example.endpoint/v1/text:generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    const json = await r.json();
    res.status(r.status).json(json);
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Unknown error' });
  }
}
