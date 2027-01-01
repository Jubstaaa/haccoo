# HACCOO

Company website for HACCOO, a small software studio: one localized landing page with projects, team and contact sections, in English and Turkish with a light and dark theme.

## Architecture

```mermaid
flowchart LR
    visitor[Visitor] --> rule[Cloudflare redirect rule]
    rule -->|www| redirect[301 to haccoo.dev]
    rule --> worker[Cloudflare Worker haccoo]
    worker -->|/| locale[Accept-Language to /en/ or /tr/]
    worker -->|/en/privacy| slash[308 to /en/privacy/]
    worker --> assets[Static assets from out/]
    build[next build, output export] --> assets
    content[messages/*.json, lib/content.ts] --> build
    browser[Visitor's browser] --> sentry[Sentry EU]
```

A Next.js static export served by Workers static assets. A single redirect rule of the `haccoo.dev` zone sends `www.haccoo.dev` to the apex with a 301, keeping path and query. The only code at the edge is `worker/index.ts`, which picks the locale for `/` and permanently redirects a page path without its trailing slash (308); it shares `i18n/` negotiation and `lib/site.ts` with the site, so both agree on locales and URLs. Cache headers come from `public/_headers`. Browser errors go to Sentry (EU region, project `haccoo`) through `@sentry/nextjs` with the shared privacy options of `@jubstaa/config/sentry` (`lib/sentry.ts`); the CSP in `public/_headers` allows the Sentry EU ingest origin for them.

## Getting started

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the site on http://localhost:3000/en/ with hot reload; changing `package.json` or `bun.lock` restarts it. The locale redirect on `/` lives in the Worker, so the dev server starts at a locale path. The first run also installs the lefthook hooks of [configs](https://github.com/Jubstaaa/configs), which run in the container: ESLint and Prettier on the staged files before each commit, and `verify`, `audit` and alint before each push. If the hooks are missing, write them with `docker compose run --rm dev bunx lefthook install`.

### Environment

The site builds without any variable; the deploy sets them.

| Name                     | Purpose                                                                                                                                        | Example                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN for browser errors; empty turns reporting off. The deploy reads it from the folder `/haccoo` of the Infisical project `public-env`. | `https://<key>@o0.ingest.de.sentry.io/0` |
| `NEXT_PUBLIC_RELEASE_ID` | Release the errors are tagged with; the deploy passes the commit SHA.                                                                          | `ba51ed9`                                |

Run the same checks as the CI quality gate (format check, lint, typecheck, test, knip, jscpd, depcruise, build and `verify:export`) with:

```sh
docker compose run --rm dev bun run verify
```

Each step is also its own script, for example `docker compose run --rm dev bun run lint`. Lighthouse audits the live site every Monday with the shared score assertions and opens an issue when it fails (`lighthouse.yml`).

## Deployment

Every push to `main` runs `ci.yml`; once its `check` passed and when the push changed the site, its `deploy` job runs the `cloudflare-deploy` workflow of [deploy-actions](https://github.com/Jubstaaa/deploy-actions) builds, runs `verify:export` and deploys in the `Production` environment, with the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. After a successful deploy, the same Playwright smoke test checks the live site in Desktop Chrome and on an iPhone 15. Pull requests run the quality gate and a Playwright smoke test of the local build on the same two devices.

To roll back, run the `rollback.yml` workflow; an empty version goes back one step. As a fallback, put `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in `.env` and deploy by hand with `docker compose run --rm dev bun run deploy`; Wrangler cannot log in from the container.

## License

[MIT](LICENSE)
