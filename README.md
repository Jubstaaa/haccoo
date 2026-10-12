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

`.github/workflows/deploy.yml` builds the export on every push to `main`, sanity-checks the output, and rsyncs `out/` to a server over SSH. The workflow reads the `DO_SSH_KEY`, `DO_HOST` and `DO_USER` repository secrets.
