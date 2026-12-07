# BlackOwl-Journey-PWA

Digital Recruitment & Onboarding System — JOURNEY 1.1.

## Cloudflare Workers deployment

The existing Worker `blackowl-journey-pwa` is now the deployment target. Connect this Git repository and use the following Workers Builds settings:

| Setting | Value |
| --- | --- |
| Worker name | `blackowl-journey-pwa` |
| Production branch | `main` |
| Root directory | Leave blank (default repository root) |
| Build command | `node build-assets.mjs` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` (or disable preview builds) |

The build script stages only the seven intended public assets into `dist`. Wrangler serves those assets via `ASSETS`, and `worker.js` routes POST `/api/journey` through the existing API handler. The API handler and backend contract remain unchanged.

Set `JOURNEY_GAS_URL` and `JOURNEY_PROXY_SECRET` in the Worker's runtime Variables and Secrets, not build variables. Keep the secret and candidate records out of GitHub. Never upload backend source or credentials to the public asset directory.

`config.js` remains in demo mode until backend, admin allowlist and the site's Google OAuth origin are configured. Keep production Asana automation disabled until isolated end-to-end testing passes. The repository's original frontend and Pages handler are preserved.

## Fresh build after configuration changes

Use a new push to `main` if an old build cannot be retried. Confirm that the new build log contains `JOURNEY: staged 7 public assets.` before Wrangler deploys. A failed historical build does not indicate the current commit has failed. If no new build appears, check the Workers Builds Git connection, production branch and automatic build triggers. Do not activate demo data as a production recruitment workflow.
