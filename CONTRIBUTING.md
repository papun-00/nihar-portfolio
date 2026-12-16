# Contributing to Nihar's 3D Developer Portfolio

Thank you for your interest in contributing! This guide outlines our branching model, commit conventions, and local verification checks.

## Branching Workflow

- `main`: Production-ready branch (auto-deploys to Vercel Production).
- `develop`: Ongoing integration branch for upcoming features and fixes.
- Feature & fix branches: Branch off `develop` using `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>`, or `test/<short-name>`, and open a Pull Request back into `develop` (or `main` for releases).

```bash
git checkout develop
git pull origin develop
git checkout -b feat/your-feature-name
```

## Conventional Commits

Please format commit messages using [Conventional Commits](https://www.conventionalcommits.org/):

- `feat: ...` — New features or interactive capabilities
- `fix: ...` — Bug fixes
- `chore: ...` — Maintenance, dependencies, or configuration
- `docs: ...` — Documentation updates
- `test: ...` — Unit, component, or E2E test additions/updates
- `ci: ...` — CI/CD workflow or Dependabot changes
- `refactor: ...` — Code cleanup without behavior changes

## Pre-PR Verification Checklist

Before opening a Pull Request, run the full local verification suite:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Security Guidelines

- Never commit `.env.local`, API keys, or secrets.
- Use `.env.example` for placeholder variable names only.
- Validate all user inputs in `src/lib/validation.ts` and preserve rate limits on `/api/chat` and `/api/contact`.
