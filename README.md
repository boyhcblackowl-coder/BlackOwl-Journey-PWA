# BlackOwl-Journey-PWA

Digital Recruitment & Onboarding System — JOURNEY 1.1.

## Deployment

Use Cloudflare **Pages** with Git integration (not a Workers Builds project).

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `exit 0` |
| Build output directory | `.` |
| Root directory | Default repository root |

The same-origin API is implemented by `functions/api/journey.js`. Configure `JOURNEY_GAS_URL` and `JOURNEY_PROXY_SECRET` as Cloudflare Pages server-side secrets, then redeploy. Never put backend credentials, candidate records or documents in the repository.

## Release mode

`config.js` defaults to demo mode. Set `demo: false` and supply the public OAuth web client ID only after configuring the backend, allowed admin accounts and authorized site origin. Keep production Asana automation disabled until isolated end-to-end testing passes.

The existing source files are preserved. Prefer a private repository for internal project maintenance; access controls for candidate data must be enforced on the backend regardless of repository visibility.
