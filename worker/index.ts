import { preferredLocale } from '../i18n/negotiate'
import { SITE_URL } from '../lib/site'

interface Env {
    ASSETS: Fetcher
}

const CANONICAL_HOST = new URL(SITE_URL).hostname

export default {
    async fetch(request, env) {
        const url = new URL(request.url)

        if (url.hostname === `www.${CANONICAL_HOST}`) {
            url.hostname = CANONICAL_HOST
            return Response.redirect(url.href, 301)
        }

        if (url.pathname === '/') {
            return new Response(null, {
                headers: {
                    'Cache-Control': 'no-store',
                    'Location': `/${preferredLocale(request.headers.get('Accept-Language'))}/`,
                    'Vary': 'Accept-Language',
                },
                status: 302,
            })
        }

        return env.ASSETS.fetch(request)
    },
} satisfies ExportedHandler<Env>
