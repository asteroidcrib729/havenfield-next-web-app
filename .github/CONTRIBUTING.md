# Contributing

Thank you for your interest in Havenfield. This repository is a single-publisher portfolio
application built with Next.js App Router, React, strict TypeScript, Tailwind CSS, PostgreSQL, and
local SQLite for isolated development/tests.

## Local Setup

Use **Node.js 24** (see `.nvmrc`):

```bash
npm ci
npm run db:migrate
npm run db:seed
npm run dev
```

Leave `DATABASE_URL` blank for an isolated SQLite database stored under `.local/.data/`.
See `docs/local-preview.md` for optional connected Preview setup.

## Repository Conventions

- **Authored Markdown:** Keep `README.md` as the only authored Markdown file at the repository root.
  Place guides, plans, and records under `docs/`.
- **Local runtime artifacts:** Generated builds, caches, databases, uploads, and test outputs live
  under git-ignored `.local/` (except `.vercel/`, which the Vercel CLI requires at the root).
- **Formatting:** Prettier (including `prettier-plugin-sql`) and `.editorconfig` enforce 2-space
  indentation, LF line endings, and 100-column wrapping.
- **Database migrations:** Never edit an already-applied migration in `database/migrations/` (its
  SHA-256 checksum is verified at startup). Add a new numbered SQL file and format it **before**
  applying it; once applied, list it in `.prettierignore`.
- **Secrets:** Never commit `.env*` files (other than `.env.example`), credentials, keys, or
  runtime databases.

## Checks Before Opening a Pull Request

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npm run build
# Optional local integration & browser suites:
npm run test:postgres
npm run test:e2e
```
