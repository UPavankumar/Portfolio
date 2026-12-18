# pavan-kumar.is-a.dev

Pavan Kumar's portfolio: a React site that is prerendered to static HTML at build time and deployed to Firebase Hosting, with Alfred, a grounded chat assistant, on every page.

Live: https://pavan-kumar.is-a.dev

## What is here

| Path | What it is |
|---|---|
| `/` | Home: what he builds, the four systems, the FAQ |
| `/projects` | Case studies per system: the problem, the build, the hard part, the decisions, the result |
| `/about` | Career story, experience, education, skills, and the interview FAQ |
| `/blog` | Four long-form articles on the systems |
| `/contact` | Contact form that posts to a Google Apps Script webhook |

Content lives in `src/data/`: `resume.ts` (profile, experience, projects, skills), `caseStudies.ts` (the depth behind each project), `faqs.ts`, `knowledge_base.md` (what Alfred knows) and `content/blog/*.md`. Changing those files changes the site; no component edits needed.

## How it works

```
src/ (React + TypeScript)
  ├─ vite build                 → dist/ (client bundle)
  ├─ vite build --ssr           → dist-ssr/ (server render)
  └─ scripts/prerender.mjs      → every route written as static HTML into dist/
Firebase Hosting serves dist/ with an SPA rewrite as the fallback.
GitHub Actions runs the build and deploys on every push to main.
```

Prerendering means the text is in the HTML before JavaScript runs: search engines read it directly and the first paint is fast.

Alfred calls a Cloudflare Worker (`worker/`), which holds the Groq key as a secret and forwards one request at a time to Groq. The key is never in this repository or in the bundle: Vite inlines every `VITE_` variable into public JavaScript, so a key placed there is readable by anyone.

## Run it

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # tsc, client build, SSR build, prerender into dist/
npm run preview
```

Alfred needs `VITE_WORKER_URL` set (see `.github/workflows/firebase-hosting.yml`). Without it the chat answers from the built-in knowledge graph in `src/lib/ask.ts` instead of the live model.

## The worker

```bash
cd worker
npx wrangler deploy
npx wrangler secret put GROQ_API_KEY
```

Set the deployed URL as the `VITE_WORKER_URL` repository secret. The worker allows only the portfolio's own origins and only the two chat models, so it cannot be borrowed as a free API proxy.

## Deploy

Push to `main`. The workflow builds and deploys to the `portfolio-u-pavan-kumar` Firebase project. Required secrets: `FIREBASE_SERVICE_ACCOUNT_PORTFOLIO_U_PAVAN_KUMAR`, `VITE_WORKER_URL`, `VITE_WEBHOOK_URL`.

## Stack

React 19, TypeScript, Vite 7, Tailwind 4, React Router, framer-motion, Phosphor icons, marked. Firebase Hosting for delivery, a Cloudflare Worker for the chat proxy, Groq for the model.
