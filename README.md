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

```sh
bun install
bun run dev
```

No environment variables are needed to build the site.

## Development

```sh
bun run lint
bun run typecheck
bun run test
bun run build && bun run verify:export && bun run lighthouse
```

`verify:export` is a script, not workflow shell, because a half-written export replaces the live site as happily as a whole one, and a script also runs locally.

## Deployment

A push to `main` runs `deploy.yml`: it builds, runs `verify:export` and deploys through the `cloudflare` action of [deploy-actions](https://github.com/Jubstaaa/deploy-actions), with the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. Pull requests run the quality gate, the worker typecheck and Lighthouse CI.

To roll back, run the `rollback.yml` workflow; an empty version goes back one step. As a fallback, deploy by hand with `bun run deploy` and `CLOUDFLARE_ACCOUNT_ID` set.

## License

[MIT](LICENSE)
