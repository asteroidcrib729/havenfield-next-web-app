# Security Policy

Havenfield is a fictional real estate portfolio and editorial publishing application. Production
runs at `https://havenfieldre.vercel.app` without real property listings, payment processing, or
outbound inquiry emails.

## Supported Versions

Only the current default branch (`main`) and the active Vercel Production deployment receive
security fixes.

## Reporting a Vulnerability

Please report suspected vulnerabilities privately rather than opening a public issue or pull
request.

1. Use GitHub's **Private vulnerability reporting** tab on this repository (if enabled), or
   contact the repository maintainer (`@asteroidcrib729`) privately.
2. Include the affected route or file, reproduction steps, and potential impact.
3. Do **not** include real passwords, session cookies, database URLs, or personal data in reports.
4. Do **not** test destructive actions, load/DoS traffic, or unauthorized modifications against the
   live Production deployment or Preview database.

## Security Boundaries & Automated Checks

- Single configured publisher (`scrypt` password hashing, signed `HttpOnly` `SameSite=Strict`
  cookies bound to the password-hash fingerprint, exact-origin CSRF checks, SQL-backed rate limits).
- Per-request nonce Content Security Policy (`strict-dynamic`, `frame-ancestors 'none'`).
- Parameterized SQL queries across PostgreSQL and local SQLite; remote TLS verification is enforced.
- Automated workflows continuously run full-history secret scanning (Gitleaks), dependency audit &
  review, CodeQL static analysis, and security configuration/header review.
