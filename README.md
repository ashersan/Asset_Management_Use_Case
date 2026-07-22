# Meridian Advisor Workbench

A React implementation of the "Meridian Wireframes" design doc: an AI-assisted
relationship-management prototype for wealth advisors, covering ten scenes
across two client journeys.

- **Track A — Inheritance** (Michael Thompson): RM home → meeting prep →
  deployment planner → 529 education planning → post-meeting wrap → mobile
  tax-loss-harvest alert.
- **Track B — Retention** (Susan Chen): RM home → meeting prep → reallocation
  & tax-lot planning → post-meeting wrap → mobile CPI/re-ladder alert.

## Stack

React 19 + TypeScript, Vite, Tailwind CSS v4, React Router.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` for the scene index, or jump directly to a
scene route (`/a1`–`/a5`, `/a3-5`, `/b1`–`/b5`).

```bash
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Structure

- `src/scenes/` — one component per wireframe scene, plus `Home.tsx` for the
  track/scene index.
- `src/components/ui.tsx` — shared primitives (panels, chips, KPIs, stacked
  bars, timeline, sliders, phone frame) used across scenes.
- `src/components/Shell.tsx` — page chrome with scene breadcrumb and
  prev/next navigation within a track.
- `src/data/scenes.ts` — scene metadata (route, track, title) driving
  navigation and the index page.
