# LifeOS

LifeOS is a personal operating system prototype that brings priorities, habits, goals, focus time and daily reflection into one workspace.

## Try the interactive demo
The default experience is an independent, no-account demo with synthetic example data and browser-local persistence. Complete or edit tasks, log habits, increment goals, run a focus session, save a check-in, view derived insights, and export or reset the workspace. It needs no API keys. Planning prompts are rules-based, not an LLM.

Do not enter sensitive or confidential details into the demo. Data stays in this browser's local storage (not encrypted or synced) and can be cleared using Reset demo or browser settings.

## Local development

```bash
npm ci
npm run dev
npm run build
npm run preview
node --test tests/demo-model.test.mjs
```

## Deploy on Vercel

Import this repository, choose the Vite framework preset, root directory `.`, build command `npm run build`, output directory `dist`. No environment variables are required for the demo. The included vercel.json handles client-side routes.

## Optional connected workspace

The original React/Supabase application remains available. To enable it, configure the variables in .env.example in your own Vercel environment and set VITE_ENABLE_CLOUD=true. The demo includes an entry to the connected workspace. That application requires a configured Supabase project, database migrations, authentication and the original edge functions; check your own backend configuration and security policies before using it with real data. The public demo is deliberately isolated from the backend. It does not claim clinical or medical advice.

## Tech stack

React, TypeScript, Vite, Tailwind, shadcn/ui and Supabase for the existing connected app. The portfolio demo uses a small dependency-free browser UI and tested pure state functions.

## Project goals

- Reduce the friction of tracking progress across different areas of life.
- Make day-to-day activity measurable without claiming unsupported outcomes.
- Make the prototype immediately usable in recruiter and stakeholder reviews.
