# HACCOO

Company website for HACCOO, a small software studio. It is a single localized landing page with hero, projects (Waqt, Dreamlio and the site itself), team and contact sections, available in English and Turkish with a light/dark theme toggle.

## Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- next-intl (`messages/en.json`, `messages/tr.json`)
- next-themes
- Tailwind CSS 4
- Bun as package manager

## Running it

```sh
bun install
bun run dev
bun run build    # static export to out/
bun run lint
```

No environment variables are needed to build the site.

## Deployment

The site is served by Cloudflare Workers static assets (`wrangler.jsonc`, Worker `haccoo`) on the `haccoo.dev` and `www.haccoo.dev` custom domains. `worker/index.ts` redirects `www.haccoo.dev` to `haccoo.dev` (301, path and query kept) and sends `/` to `/tr/` or `/en/` based on `Accept-Language`; everything else is a file from `out/`, with cache headers from `public/_headers`.

Deploys happen automatically through Cloudflare Workers Builds on every push to `main`, so no GitHub secret is needed. `.github/workflows/ci.yml` only builds and sanity-checks the export on every push and pull request. As a fallback, deploy by hand with:

```sh
CLOUDFLARE_ACCOUNT_ID=3f3477575d9d049c84f20acfccb9a89a bun run deploy
```
