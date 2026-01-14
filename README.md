# Tensura Store (Supabase + Vite + React + Tailwind)

Overview
- Frontend: React + Vite + TypeScript + Tailwind (mobile-first, dark mode ready)
- Backend: Supabase (Auth, Storage, Postgres)
- Serverless API wrappers: Vercel/Netlify serverless functions (proxy to Gemini, Hugging Face, OpenRouter). Secrets live in server env.

SECURITY FIRST
- Do NOT commit real API keys.
- Rotate any keys you exposed publicly immediately.
- Put client-safe keys (VITE_*) only in build-time envs and server-side keys in Vercel/Netlify/GitHub Secrets.

Local development
1. Create a Supabase project and a storage bucket named `files`.
2. Run the SQL migration (db/migrations/001_create_tables.sql) in Supabase SQL editor.
3. Copy `.env.example` -> `.env` and fill values (local dev only; do not commit .env).
4. Install deps:
   npm install
5. Run dev:
   npm run dev

Deployment
- I recommend Vercel:
  - Push repo to GitHub.
  - Add environment variables (GEMINI_API_KEY, HUGGINGFACE_API_KEY, OPENROUTER_API_KEY, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY if used) in the Vercel project settings.
  - Vercel will build and deploy the site and deploy the serverless functions under `/api/*`.

GitHub Pages option
- You can still build a static site and deploy it to GitHub Pages, but serverless functions must be hosted elsewhere (Vercel/Netlify). Service keys must NOT be used in the client.

Next steps & improvements
- Add strong Row Level Security (RLS) policies in Supabase to protect tables.
- Add RPCs or Postgres functions for atomic increment operations and admin-only aggregations.
- Add file streaming/download endpoints that check auth and create download records atomically (use serverless endpoint with SUPABASE_SERVICE_ROLE_KEY).
- Add E2E tests, unit tests for services, and CI workflows.

If you want, I will:
- Generate a branch with all these files ready to commit.
- Provide GitHub Actions workflow to deploy to GitHub Pages (if you insist).
- Or push to your repo/PR if you add me as a collaborator or make the repo public.

IMPORTANT: The API keys you pasted in chat were publicly exposed. Rotate/revoke them now and use fresh keys stored in server secrets.
