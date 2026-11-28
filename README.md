# HACCOO

Company website for HACCOO, a small software studio. It is a single localized landing page with hero, projects (Waqt, Dreamlio and the site itself), team and contact sections, available in English and Turkish with a light/dark theme toggle.

## Getting started

```sh
bun install
bun run dev
bun run build    # static export to out/
bun run lint
```

No environment variables are needed to build the site.

## Development

### Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- next-intl (`messages/en.json`, `messages/tr.json`)
- next-themes
- Tailwind CSS 4
- Bun as package manager

## Deployment

The site is served by Cloudflare Workers static assets (`wrangler.jsonc`, Worker `haccoo`) on the `haccoo.dev` and `www.haccoo.dev` custom domains. `worker/index.ts` redirects `www.haccoo.dev` to `haccoo.dev` (301, path and query kept) and sends `/` to `/tr/` or `/en/` based on `Accept-Language`; everything else is a file from `out/`, with cache headers from `public/_headers`.

A push to `main` runs `.github/workflows/deploy.yml`: it installs, builds the static export, runs `verify:export` and hands the result to [`Jubstaaa/deploy-actions/cloudflare`](https://github.com/Jubstaaa/deploy-actions), which runs `wrangler deploy`. The workflow reads the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. Until this existed the deploy ran from a laptop, so nothing recorded which commit was live. `.github/workflows/ci.yml` runs the quality gate, `verify:export` and the worker typecheck on every pull request, and `.github/workflows/rollback.yml` serves a previous version on demand (manual run, empty version rolls back one step).

`verify:export` is a script rather than a block of shell inside the workflow because the thing it guards against is real: a half-written export replaces the live site exactly as happily as a whole one. Being a script, it also runs locally before you push.

As a fallback, deploy by hand with:

```sh
CLOUDFLARE_ACCOUNT_ID=3f3477575d9d049c84f20acfccb9a89a bun run deploy
```

## License

[MIT](LICENSE)
