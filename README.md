# One Tap Decision

One Tap Decision is a mobile-first personal decision memory app. This version is a working local-first prototype: users can create a local account, log in, and save decisions in the browser so the core idea works without backend setup.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Browser local storage for the working prototype

## Working Features

- Animated welcome page at `/`
- Local signup, login, protected dashboard routes, and logout
- Dashboard with total decisions, pending outcome reviews, average confidence, and recent decisions
- Delete individual previous outcomes or clear all saved outcomes from the dashboard
- Minimal create flow with one question, category, and a short context box
- Optional fine-tune controls for confidence, urgency, risk, limits, and date
- Decision result page with a generated outcome, outcome score, reasoning, next steps, and requirement breakdown
- Cooking category for questions like "What should I cook today?" with meal-focused recommendations and a broad list of dish alternatives
- Light/dark mode toggle in the top-right header
- Smooth page, card, button, panel, and result animations
- Responsive mobile, tablet, desktop, and installable PWA metadata
- Optional demo data for quick testing
- PWA metadata, icons, offline page, privacy, terms, and support pages

## Local Setup

Quick start on Windows:

```text
Double-click start-app.bat
```

Wait for it to finish preparing the app, keep that window open, then open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

Manual setup:

1. Install dependencies:

```bash
npm install
```

If you prefer pnpm:

```bash
pnpm install
```

2. Run the app:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000).

If `npm` is not recognized, install Node.js LTS from [nodejs.org](https://nodejs.org), then reopen your terminal and run the commands again.

## Outcome Logic

Each requirement is weighted by importance and whether it is met:

```text
requirement_fit = sum(requirement_status_score * importance) / sum(10 * importance)
```

The app combines requirement fit, confidence, and risk level into a 0-100 outcome score, then returns:

```text
Proceed
Proceed carefully
Wait
Do not choose this yet
```

The result page shows why that outcome was returned and what to do next.

## Current Data Storage

This prototype stores accounts and decisions in browser local storage under:

```text
one-tap-decision-accounts-v1
one-tap-decision-session-v1
one-tap-decision-outcomes-v1
```

That means the core flow works immediately, but accounts and decisions stay on the same browser/device. A backend can be added later after the idea is validated.

## Project Structure

```text
app/
  login                   Local login page
  signup                  Local signup page
  (app)/dashboard        Working dashboard
  (app)/decisions/new    Working create decision flow
  (app)/decisions/[id]   Working decision result page
components/              Shared UI and workflow components
lib/local-decisions.ts   Local decision persistence
public/                  Static assets and PWA files
```

## Publishing

This project includes `netlify.toml`, so Netlify already has the build settings it needs.

1. Create a free account at [Netlify](https://www.netlify.com/).
2. Put this project on GitHub.
3. In Netlify, choose **Add new project** then **Import an existing project**.
4. Pick the GitHub repository for One Tap Decision.
5. Use these settings if Netlify asks:

```text
Build command: pnpm run build
Publish directory: .next
Node version: 20
```

6. Click **Deploy**. Netlify will give you a free `netlify.app` website URL.
7. In Netlify's environment variables, add:

```text
NEXT_PUBLIC_APP_URL=https://your-netlify-site-name.netlify.app
```

Then redeploy once so shared links and app metadata use the real website URL.

Use [docs-publishing.md](./docs-publishing.md) for PWA checks and Android/iOS wrapper notes. This prototype uses browser storage, so decisions stay on each visitor's device. For a public multi-user app later, replace local storage with a real backend.
