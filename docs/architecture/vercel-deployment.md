# Vercel Deployment

## Deployment model

Deploy one repository: Vite static frontend plus FastAPI in Vercel Python Functions. Verify current official runtime status, supported Python version, size/body/duration limits, and configuration at implementation time.

## Required configuration

- Reproducible frontend build/output and `api/index.py` entry.
- SPA rewrite that never shadows `/api/*`.
- Same-origin API URLs in production.
- Validated environment schema; no secret in `VITE_*` or output.
- `vercel.json` security headers aligned with API responses.
- Include/exclude patterns that keep the Python bundle comfortably within limits.
- `vercel dev` workflow plus mandatory `vercel build` and preview smoke tests.

## Application limits

Use a 1 MiB input limit (or smaller measured decision), scalar cap, filename/option limits, timeouts, and concurrency/abuse controls—well below provider ceilings. Reject early. Document response-size/function-duration/cold-start budgets for document formats.

## State and filesystem

Instances are disposable. No durable state/files. Generate in memory. `/tmp` is permitted only when forced by a library, using random server-owned paths and `finally` cleanup; user input never affects a path.

## Environments

Local, preview, and production use explicit origins/config. Preview must exercise production build, headers, PWA, API routes, and export generation. Production deployment/release requires explicit authorization.

## Diagnostics

Health/metadata may expose status, app/build version, supported formats/limits, and Unicode version. Do not expose secrets, filesystem paths, dependencies, environment names beyond intended public metadata, or detailed exceptions.

## Verification

Test routing, methods, headers, CSP, body limits, cold start, bundle/function sizes, errors, no-store behavior, logs/redaction, PWA cache exclusion, and production-like DOCX/PDF downloads.
