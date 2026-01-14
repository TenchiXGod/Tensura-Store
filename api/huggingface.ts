// Vercel serverless function to proxy requests to Hugging Face Inference API.
// Set HUGGINGFACE_API_KEY in secrets.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import fetch from 'node-fetch';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  const apiKey = process.env.HUGGINGFACE_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'HUGGINGFACE_API_KEY not configured' });

  const { model, inputs, parameters } = req.body;
  if (!model || !inputs) return res.status(400).json({ error: 'Missing model or inputs in body' });

  try {
    const r = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs, parameters })
    });

    const result = await r.json();
    res.status(r.status).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Unknown error' });
  }
}
