# Pavan Kumar - Portfolio (React + Vite)

The site at https://pavan-kumar.is-a.dev is a React + Vite single-page app with a prerender step, deployed to Firebase Hosting from this repository by GitHub Actions.

## Layout

- `src/` - pages, components and content (resume, case studies, blog posts, Alfred knowledge base)
- `src/lib/ask.ts` - Alfred, the on-site assistant. It calls a server-side proxy, never Groq directly.
- `worker/` - the original Cloudflare Worker proxy for the Groq key (superseded by the Vercel function below)
- `api/` - not in this repo: the live proxy runs as a Vercel function so the Groq key never reaches the browser

## Alfred

Alfred streams answers from Groq through a proxy at `VITE_WORKER_URL`. The key lives in the proxy's environment, never in this repo or the built bundle. If `VITE_WORKER_URL` is unset the assistant falls back to built-in answers.

Models in use: `openai/gpt-oss-120b` (primary) and `openai/gpt-oss-20b` (fallback).

## Build

```
npm ci
npm run build
```

Deploys automatically on push to `main` via `.github/workflows/firebase-hosting.yml`.
