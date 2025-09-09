# SaaS Starter API (Express + JWT)

Minimal, production‑leaning API starter you can push to GitHub.

## Features
- Express 4, Helmet, CORS, Morgan
- `/health`, `/api/v1/auth/register`, `/api/v1/auth/login`, `/api/v1/profile` (JWT protected)
- Dockerfile + docker‑compose
- OpenAPI spec (`openapi.yaml`)
- GitHub Actions CI (`.github/workflows/node-ci.yml`)

## Quickstart
```bash
npm install
npm run dev
# http://localhost:4000/health
```

## Docker
```bash
docker compose up --build
```

## Next steps
- Replace in‑memory users with a real DB (PostgreSQL/MongoDB).
- Add tests (Jest) and env‑secrets management.
- Add rate‑limiting, request‑id middleware, and tracing (OpenTelemetry).
