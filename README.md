# HACCOO

Company website for HACCOO, a small software studio. It is a single localized landing page with hero, projects (Waqt, Dreamlio and the site itself), team and contact sections, available in English and Turkish with a light/dark theme toggle.

## Getting started

```sh
bun install
bun run dev
bun run build    # static export to out/
bun run lint
bun run test
```

No environment variables are needed to build the site.

## Development

### Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- next-intl (`messages/en.json`, `messages/tr.json`)
- next-themes
- Tailwind CSS 4
- Tailwind `dark:` variants follow the `.dark` class set by next-themes
- Vitest for the shared site helpers and the locale negotiation
- Bun as package manager

### Layout

- `app/[locale]/_components/` page sections and shared UI, `app/[locale]/_legal/` the privacy and terms route factory
- `lib/site.ts` origin, email, Instagram and hreflang helpers used by the layout, legal pages, sitemap and worker; `lib/content.ts` the project and team data
- `i18n/` routing and `Accept-Language` negotiation (`@formatjs/intl-localematcher` with `negotiator`), shared with the worker

## Deployment

The site is served by Cloudflare Workers static assets (`wrangler.jsonc`, Worker `haccoo`) on the `haccoo.dev` and `www.haccoo.dev` custom domains. `worker/index.ts` redirects `www.haccoo.dev` to `haccoo.dev` (301, path and query kept) and sends `/` to the best matching locale of `Accept-Language` (`/en/` when nothing matches); everything else is a file from `out/`, with cache headers from `public/_headers`.

A push to `main` runs `.github/workflows/deploy.yml`: it installs, builds the static export, runs `verify:export` and hands the result to [`Jubstaaa/deploy-actions/cloudflare`](https://github.com/Jubstaaa/deploy-actions), which runs `wrangler deploy`. The workflow reads the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. Until this existed the deploy ran from a laptop, so nothing recorded which commit was live. `.github/workflows/ci.yml` runs the quality gate, `verify:export`, the worker typecheck and Lighthouse CI on every pull request, and `.github/workflows/rollback.yml` serves a previous version on demand (manual run, empty version rolls back one step).

Lighthouse CI (`bun run lighthouse` after a build; `lighthouserc.json`) audits the English and Turkish home pages and the privacy page from `out/` and fails below 0.9 for performance, 0.95 for accessibility and best practices, and 1 for SEO. CI runs it through the shared `lighthouse` workflow of deploy-actions, one parallel job per page.

`verify:export` is a script rather than a block of shell inside the workflow because the thing it guards against is real: a half-written export replaces the live site exactly as happily as a whole one. Being a script, it also runs locally before you push.

As a fallback, deploy by hand with:

```sh
CLOUDFLARE_ACCOUNT_ID=3f3477575d9d049c84f20acfccb9a89a bun run deploy
```

## License

[MIT](LICENSE)
