# Havenfield

[![Application checks](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/checks.yml/badge.svg)](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/checks.yml)
[![CodeQL](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/codeql.yml/badge.svg)](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/codeql.yml)
[![Secret scanning](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/secret-scanning.yml/badge.svg)](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/secret-scanning.yml)
[![Dependency security](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/dependency-security.yml/badge.svg)](https://github.com/asteroidcrib729/havenfield-next-web-app/actions/workflows/dependency-security.yml)
[![Live Deployment](https://img.shields.io/badge/live-havenfieldre.vercel.app-242b27?logo=vercel)](https://havenfieldre.vercel.app)
[![License: MIT](https://img.shields.io/badge/license-MIT-875a40)](LICENSE)

`Next.js 16` · `React 19` · `TypeScript` · `Tailwind CSS v4` · `PostgreSQL` · `Vercel Blob` · `Playwright` · `Vitest`

An original, end-to-end engineering build — **frontend storefront, authenticated PostgreSQL CMS/editorial studio, media pipeline, and Playwright CI** — presented through a fictional architectural real estate portfolio brand.

[**Live site**](https://havenfieldre.vercel.app) · [**Public studio tour**](https://havenfieldre.vercel.app/studio-demo) · [**Walkthrough video (MP4)**](https://havenfieldre.vercel.app/media/havenfield-walkthrough.mp4) · [**Case study**](docs/case-study.md) · [**Runbook**](docs/runbook.md)

![Full Havenfield landing page on the live production website](docs/screenshots/home-desktop.png)

> Captured from live production on 17 October 2026 (`1440 × 4035 px`). A [full-page mobile capture](docs/screenshots/home-mobile.png) (`375 × 7156 px`) is also available. In the recorded three-run mobile lab comparison, homepage median LCP improved from **2.92 s to 2.13 s** with **0 CLS** ([measurements](docs/development-plan-04-closure.md) — lab results, not a field guarantee).

## Key Features

- **Public Property Discovery:** Shareable URL search/filtering & sorting, keyboard-accessible galleries with 28 original architectural images, four illustrative floor plans, print/PDF property brochures, browser-local saved homes & 3-home comparison, and a consented demo inquiry form.
- **Public Read-Only Studio Tour (`/studio-demo`):** Interactive showcase using fixed fictional samples — never exposes private APIs or records.
- **Editorial Publishing Studio (`/admin`):** Single-publisher `scrypt` authentication with password-bound signed cookies, property catalog authoring (draft/published, gallery ordering, focal points, optimistic concurrency, revisions, inquiry-safe deletion), draft/published/scheduled journal articles (6 published, 3 private drafts), interrupted-writing recovery, safe Markdown previews, reusable media library with reference protection, SEO metadata, slug redirects, RSS, and sitemap.
- **Inquiry Inbox & Recovery:** Conversation stages, private notes, property filtering, version-protected saves, formula-safe CSV exports, durable audit records, and checksummed encrypted database-and-media recovery bundles (format 4, backward-compatible with formats 1–3).
- **Hardened Security & CI:** Per-request nonce CSP (`strict-dynamic`), exact-origin CSRF checks, SQL-backed rate limits, GitHub Actions CI covering formatting, types, lint, unit/PostgreSQL/Playwright suites, Gitleaks secret scanning, CodeQL, dependency security, and static security review.

## Architecture

```mermaid
flowchart LR
  Visitor["Visitor Browser"] -->|HTTPS + Nonce CSP| Proxy["src/proxy.ts<br/>(CSP, HSTS, Request ID, noindex)"]
  Publisher["Publisher Browser"] -->|Signed HttpOnly Cookie + CSRF| Proxy
  Proxy --> App["Next.js App Router<br/>Public Pages & /admin Studio"]
  App --> API["Node.js REST Route Handlers<br/>/api/** (Zod Validation)"]
  API --> Services["Server Services<br/>src/server/*"]
  Services --> DB[("PostgreSQL (Hosted)<br/>SQLite (Local Isolated)")]
  Services --> Blob[("Vercel Blob (Hosted)<br/>Local Uploads (.local/.data)")]
  Cron["Vercel Cron<br/>03:00 UTC (CRON_SECRET)"] --> API
  CI["GitHub Actions<br/>checks · codeql · secret-scanning<br/>dependency-security · code-scanning"] -.->|push to main| App
```

## Quick Start

Use **Node.js 24** (see `.nvmrc`). With blank database URLs, development runs against an isolated SQLite database under git-ignored `.local/.data/`:

```powershell
npm.cmd ci
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run dev
```

Open `http://localhost:3000`. To enable local `/admin/login`, copy `.env.example` to `.env.local`, set `ADMIN_EMAIL`, and run `npm.cmd run admin:password` in an interactive terminal.

For **hosted Preview**, **deployment**, **backups**, and **migration rules**, see the [Runbook](docs/runbook.md) and [Operator Guide](docs/operator-guide.md).

## Verification Commands

```powershell
npm.cmd run check          # Prettier check, TypeScript, ESLint, Vitest, Next.js build
npm.cmd run test:postgres  # Isolated PostgreSQL 18 integration & scale tests
npm.cmd run test:e2e       # Playwright end-to-end & axe accessibility journeys
npm.cmd run smoke:public   # Read-only public readiness & route check
```

## Documentation Index

All project plans, guides, records, and asset manifests live under [`docs/`](docs/); `README.md` is the sole authored Markdown file at the repository root.

| Area                    | Guides                                                                                                                                                                                                                                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Start here**          | [Runbook](docs/runbook.md) · [Case study](docs/case-study.md) · [Walkthrough transcript](docs/walkthrough-transcript.md) · [Plan 04 operator guide](docs/plan04-operator-guide.md)                                                                                                                               |
| **Operations & Access** | [Operator guide](docs/operator-guide.md) · [Admin access](docs/admin-access.md) · [Local Preview](docs/local-preview.md) · [Property & media authoring](docs/property-and-media-authoring.md) · [Formatting](docs/formatting.md)                                                                                 |
| **Data & Deployment**   | [Deployment](docs/deployment.md) · [Database recovery](docs/database-recovery.md) · [Database options](docs/database-options.md) · [Free backups](docs/free-backups.md) · [Prisma consolidation](docs/prisma-project-consolidation.md) · [Rollback rehearsal](docs/production-rollback-rehearsal.md)             |
| **Delivery & Quality**  | [Plan 01](docs/development-plans-01.md) · [Plan 02](docs/development-plan-02-closure.md) · [Plan 03](docs/development-plan-03-closure.md) · [Plan 04](docs/development-plan-04-closure.md) · [Performance & quotas](docs/performance-and-quotas.md) · [Accessibility review](docs/accessibility-owner-review.md) |
| **Assets & Provenance** | [Brand & assets](docs/brand-and-assets.md) · [Hero video record](docs/hero-video-generation.md) · [Plan 03 content ops](docs/plan03-content-operations.md) · [Design review](docs/plan03-design-review.md) · [GitHub publication](docs/github-publication.md) · [Cleanup](docs/cleanup.md)                       |

## License & Disclaimer

Application source is licensed under [MIT](LICENSE). Retained local Playfair Display and Poppins font licenses and generated-media provenance are recorded in [brand-and-assets.md](docs/brand-and-assets.md). Havenfield is a portfolio demonstration: properties, places, and guide prices are illustrative, and inquiries are stored as demo receipts without sending email or booking viewings.
