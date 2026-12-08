# Security Policy & Codebase Protection Guide — SkillLens AI

## 1. Secrets & Environment Hygiene
- **Never commit real credentials** (`.env`, API keys, MongoDB URIs with passwords, JWT secrets, or private key files).
- Only template files (`.env.example`) belong in version control.
- All `.env` and `.env.*` files, private keys (`*.pem`, `*.key`, `*.p12`, `*.pfx`), and local database dumps are blocked by `.gitignore` and the local `pre-commit` secret scanner.

## 2. Automated Repo Safeguards
- **Local Pre-Commit Hook (`.githooks/pre-commit`)**: Scans staged files via `scripts/security/secret-scan.mjs` and blocks commits containing sensitive filenames or high-confidence secret patterns.
  - Enable locally (already configured if set via repo setup):
    ```bash
    git config core.hooksPath .githooks
    ```
- **CI Security Workflow (`.github/workflows/security.yml`)**: Runs secret scanning (`gitleaks`) and dependency vulnerability audits (`npm audit` and `pip-audit`) on pushes and pull requests.

## 3. Incident Response (If a Secret Is Ever Committed)
1. **Revoke and rotate** the exposed credential immediately in the provider dashboard (GitHub, MongoDB Atlas, Render, Cloudflare, etc.). Deleting the line in a new commit does **not** remove it from Git history.
2. **Purge Git history** using `git-filter-repo` (or BFG Repo-Cleaner) and force-push only after coordinating with collaborators.
3. **Audit access logs** on the affected provider for unauthorized usage.

## 4. Reporting a Vulnerability
Please do not open public GitHub issues for security vulnerabilities. Report sensitive security findings privately to the repository maintainer.
