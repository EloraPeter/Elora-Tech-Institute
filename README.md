# Elora Tech Institute

A full-stack institute website and education platform. This repository combines an Express backend, browser-facing frontend, Firebase functions, and project documentation.

**Live site:** <https://elorapeter.github.io/Elora-Tech-Institute/>

## Requirements and local setup

- Node.js and npm
- Newly issued credentials for any OAuth, email, or payment services you use

Install dependencies from the repository root with `npm install`. Copy `backend/.env.example` to `backend/.env`, fill in the values locally, and start the API with `npm run dev` (or `npm start`). Never commit `.env` files or provider credentials. Frontend-only pages can be previewed from `frontend/`; use a static server when a page depends on root-relative paths.

The payment confirmation function reads `PAYSTACK_SECRET_KEY`, `EMAIL_USER`, and `EMAIL_APP_PASSWORD` from `functions/.env` for local work. Copy `functions/.env.example`, supply newly issued values, and configure the same values in the deployment environment before enabling the function.

## Repository map

- `backend/` — Express API, routes, and backend environment template
- `frontend/` — site and application pages
- `functions/` — Firebase function code and local environment template
- `tests/` — repository smoke checks for JavaScript syntax and safe configuration templates
- `docs/`, `ETI-Build-Plan.md`, and `todo.md` — project notes and planning
- `package.json` — backend start scripts and dependencies

## Security and deployment notes

Credentials were committed in the repository history. Rotate every previously committed secret before using the services, then keep replacements in local environment files or the relevant deployment secret manager. Removing credential files from the current revision does not remove them from earlier Git history.

## Checks

Run `npm test` from the repository root to syntax-check frontend, backend, and Firebase function scripts and verify that the checked-in environment templates contain no credential values. The backend and functions folders also expose their own `npm test` commands. GitHub Actions runs all three checks for changes to the default branch and pull requests.
