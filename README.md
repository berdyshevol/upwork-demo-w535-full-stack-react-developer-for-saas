# PulseAudit — SaaS Health Audit Dashboard

## Live demo

https://upwork-demo-w535-full-stack-react-d.vercel.app


Demo prototype for a full-stack React/Next.js "fix + build" engagement on an
existing SaaS platform. It shows the deliverable of a rescue audit: a
severity-ranked dashboard of bugs, performance issues and tech-debt items
found in a (mock) SaaS billing codebase, each with an exact `file:line`
reference and a concrete before/after fix.

## What it demonstrates

- **Dashboard (`/`)** — summary stat bar (total / open / fixed / by severity)
  plus a findings table with instant client-side filtering by severity and
  status and switchable sort order.
- **Finding detail (`/findings/[id]`)** — full description, `file:line`
  location, and a side-by-side before/after code diff for the fix.
- **About (`/about`)** — the audit methodology in three sentences.
- Next.js App Router + TypeScript + Tailwind CSS, server-rendered pages with
  a client component only where interactivity is needed.
- Behavioral test coverage: 11 Playwright acceptance tests (one per
  acceptance criterion plus edge cases: empty filter state, unknown id → 404,
  mobile viewport, zero console errors).

Findings are seeded from `data/findings.json` — no real codebase is scanned,
no database, no API keys required.

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Test

```bash
pnpm exec playwright install chromium   # once
pnpm test
```

## Build

```bash
pnpm build
```
