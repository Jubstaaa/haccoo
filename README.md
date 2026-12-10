# HACCOO

Company website for HACCOO, a small software studio: one localized landing page with projects, team and contact sections, in English and Turkish with a light and dark theme.

## Architecture

```mermaid
flowchart LR
    visitor[Visitor] --> worker[Cloudflare Worker haccoo]
    worker -->|www| redirect[301 to haccoo.dev]
    worker -->|/| locale[Accept-Language to /en/ or /tr/]
    worker --> assets[Static assets from out/]
    build[next build, output export] --> assets
    content[messages/*.json, lib/content.ts] --> build
```

A Next.js static export served by Workers static assets. The only code at the edge is `worker/index.ts`, which redirects `www` and picks the locale for `/`; it shares `i18n/` negotiation and `lib/site.ts` with the site, so both agree on locales and URLs. Cache headers come from `public/_headers`.

## Getting started

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the site on http://localhost:3000/en/ with hot reload; changing `package.json` or `bun.lock` restarts it. The locale redirect on `/` lives in the Worker, so the dev server starts at a locale path. The first run also installs the lefthook hooks of [configs](https://github.com/Jubstaaa/configs), which run in the container: ESLint and Prettier on the staged files before each commit, and `typecheck` before each push. If the hooks are missing, write them with `docker compose run --rm dev bunx lefthook install`.

No environment variables are needed to build the site.

## Development

```sh
docker compose run --rm dev bun run verify
```

`verify` runs format check, lint, typecheck, test, knip, jscpd, depcruise, build and `verify:export`, in the order of the CI quality gate. Each step is also its own script, for example `docker compose run --rm dev bun run lint`. Lighthouse needs a browser and runs in CI on pull requests.

`verify:export` is a script, not workflow shell, because a half-written export replaces the live site as happily as a whole one, and a script also runs locally.

## Deployment

A push to `main` that changes the site runs `deploy.yml`: it runs CI on that commit, then the `cloudflare-deploy` workflow of [deploy-actions](https://github.com/Jubstaaa/deploy-actions) builds, runs `verify:export` and deploys in the `Production` environment, with the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. After a successful deploy, the same Playwright smoke test checks the live site on five devices (Desktop Chrome, Firefox and Safari, Pixel 7, iPhone 15). Pull requests run the quality gate, the worker typecheck, a Playwright smoke test of the local build on the same five devices, and Lighthouse CI.

To roll back, run the `rollback.yml` workflow; an empty version goes back one step. As a fallback, put `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in `.env` and deploy by hand with `docker compose run --rm dev bun run deploy`; Wrangler cannot log in from the container.

## License

[MIT](LICENSE)
