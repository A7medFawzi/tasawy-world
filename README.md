# عالم تساوي — Tasawy World

منصة غير ربحية لتعليم الأطفال من ٦ إلى ١٢ سنة استخدام التكنولوجيا بأمان، بالعربية.

Free, non-profit, Arabic-first learning platform for children aged 6–12.

- **Start here:** [`CLAUDE.md`](CLAUDE.md) — project briefing and non-negotiable rules.
- **Design handoff (Level 1):** [`docs/handoff/README.md`](docs/handoff/README.md).
- **Build plan:** [`docs/handoff/build-plan.md`](docs/handoff/build-plan.md).

The app is built step by step from the build plan, one pull request per step, each reviewed by a developer.

## Run it locally

Needs Node.js 22.12 or newer.

```bash
npm ci
npm run dev          # http://localhost:3000
```

| Page | What it shows |
|---|---|
| `/` | Home page (placeholder until its copy is approved) |
| `/map/1` | Level 1 map for a new visitor (lesson 1.1 current) |
| `/map/1?demo=board` | The state drawn on board `Map-L1` (unit 1 done, lesson 2.1 current) |

## Preview links (Vercel)

Every pull request gets a preview link from Vercel (see the PR's checks). Rules for this project:
- Keep **Web Analytics** and **Speed Insights** off, and the **Vercel Toolbar** off for previews (CLAUDE.md §3: no trackers or third-party scripts). Our CSP blocks third-party scripts anyway.
- Keep **Deployment Protection** on, so previews open only for signed-in team members until the security review (CLAUDE.md §3 rule 11).
- The app runs in guest mode only and stores nothing on a server.

## Checks

```bash
npm run validate-content   # levels and units: ids, order, art files, Arabic alt text
npm test                   # unit tests (Vitest)
npm run build              # production build
npm run typecheck          # TypeScript (after a build, which generates Next's types)
npm run test:e2e           # Playwright: board comparison, RTL, keyboard, axe, no third-party requests
```

`npm run test:e2e` starts the production server itself, so run `npm run build` first.
Next.js telemetry is switched off by `scripts/next.mjs`; always start Next through the npm scripts.

## Layout

| Path | What |
|---|---|
| `app/` | Routes, global CSS, design tokens (`tokens.css`), self-hosted fonts (`fonts.css`) |
| `components/` | `Stage` (1280×720 design space), `LevelMap`, icons |
| `engine/` | Pure logic, e.g. station states on the level path |
| `content/` | Levels and units as JSON (lessons arrive in step 2) |
| `lib/` | Content loading, Arabic helpers |
| `public/fonts/` | Alexandria, Baloo Bhaijaan 2, Montserrat (woff2, SIL OFL, licences beside them) |
| `scripts/` | Content validation, Next.js launcher |
| `tests/` | `unit/` (Vitest) and `e2e/` (Playwright) |
