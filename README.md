# Elora Tech Institute

A full-stack institute website and education platform. The repository combines an Express backend, browser-facing frontend, serverless functions, and project documentation.

## Requirements and local setup

- Node.js and npm
- Local values for any database, OAuth, email, or payment services used by the backend

Install dependencies with `npm install`. Copy the relevant example environment configuration for the backend, fill it locally, then start the API from the repository root with `npm run dev` (or `npm start`). Never commit real credentials. Frontend-only pages can be previewed from `frontend/`; use a static server if the pages rely on root-relative paths.

## Repository map
- `backend/` — Express API and route handlers
- `frontend/` — site and application pages
- `functions/` — serverless function code
- `tests/` — project test files
- `docs/`, `ETI-Build-Plan.md`, and `todo.md` — project notes and planning
- `package.json` — backend start scripts and dependencies

Read the backend-specific setup notes before connecting any production services. This repository includes historical configuration files; rotate any credentials that have ever been committed and keep replacements in environment variables.