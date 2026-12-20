# Havenfield Runbook

Operational summary extracted from `README.md`. For full environment matrices, recovery details,
and release history, see the linked guides in this directory.

## Environments

| Environment        | Host / URL                                | Database                                        | Media Store                |
| ------------------ | ----------------------------------------- | ----------------------------------------------- | -------------------------- |
| Production         | `https://havenfieldre.vercel.app`         | Prisma Postgres `havenfield` (`main` branch)    | Vercel Blob (Production)   |
| Protected Preview  | `https://havenfieldre-preview.vercel.app` | Prisma Postgres `havenfield` (`preview` branch) | Vercel Blob (Preview)      |
| Local Preview      | `http://localhost:3000`                   | Shared Preview Postgres (`LOCAL_PREVIEW=1`)     | Shared Preview Vercel Blob |
| Local Isolated Dev | `http://localhost:3000`                   | SQLite under `.local/.data/havenfield.sqlite`   | `.local/.data/uploads/`    |

Prisma Console shows **No deploy** because the databases are consumed over PostgreSQL URLs while
Vercel hosts the Next.js application (no Prisma Compute app is used).

## Connected Local Preview

My private operator profile connects localhost to the shared hosted Preview database and media
store. Verify binding before starting (do not run migrations or seeds from this profile):

```powershell
npm.cmd run config:check
npm.cmd run db:status
npm.cmd run dev:preview
```

See [local-preview.md](local-preview.md) for full mapping and isolation checks.

## Administrator Access

For local editorial access on an isolated SQLite profile:

1. Create `.env.local` from `.env.example` (only if it does not already exist).
2. Set `ADMIN_EMAIL` and run `npm.cmd run admin:password` in an interactive terminal.
3. Save the generated `ADMIN_PASSWORD_HASH` and `SESSION_SECRET` privately, restart, and open `/admin/login`.

Hosted Production and Preview accounts use separate passwords stored outside Git in ignored
`.local/.cache/deployment/owner-access.json`. See [admin-access.md](admin-access.md) for setup and
rotation.

## Formatting & Migrations

- All applicable source, scripts, tests, config, Markdown, SVG, and SQL files are formatted with
  pinned Prettier (`prettier-plugin-sql`). See [formatting.md](formatting.md).
- Applied migrations (`001`–`004`) are immutable because their normalized SHA-256 checksums are
  checked at startup; they are individually excluded in `.prettierignore`.
- Format new migrations **before** applying them, then add them to `.prettierignore`.

## Validation & Deployment

```powershell
npm.cmd run format:check
npm.cmd run check
npm.cmd run test:postgres
npm.cmd run test:e2e
npm.cmd run smoke:public
```

- Pushing to `main` automatically deploys Production on Vercel; other branches deploy Preview.
- Local browser checks use installed Edge (or Chromium in CI), synthetic credentials, and isolated
  fixtures under `.local/.data/` cleaned up automatically after each run.
- Vercel CLI keeps `.vercel/` at the repository root (hardcoded by the CLI). Local build output
  (`.local/.next`), caches (`.local/.cache`), databases/uploads (`.local/.data`), and Playwright
  outputs (`.local/test-results`) live under git-ignored `.local/`. On Vercel builds
  (`VERCEL` env set), Next.js uses `.next` because Vercel's Next.js builder expects `/vercel/build/.next`.
- See [deployment.md](deployment.md), [operator-guide.md](operator-guide.md),
  [database-recovery.md](database-recovery.md), and [free-backups.md](free-backups.md).

## Optional Follow-Up (Explicitly Deferred From Plan 02)

Independent scheduled cloud backups ([free-backups.md](free-backups.md)), human screen-reader and
native 200%-zoom sign-off ([accessibility-owner-review.md](accessibility-owner-review.md)), field
INP, and full recovered-site/cold-invocation evidence remain optional follow-up rather than active
blockers. See [development-plan-02-closure.md](development-plan-02-closure.md).
