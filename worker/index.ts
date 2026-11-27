interface Env {
    ASSETS: Fetcher
}

const CANONICAL_HOST = 'haccoo.dev'

export default {
    async fetch(request, env) {
        const url = new URL(request.url)

        if (url.hostname === `www.${CANONICAL_HOST}`) {
            url.hostname = CANONICAL_HOST
            return Response.redirect(url.href, 301)
        }

        if (url.pathname === '/') {
            const locale = /^tr/i.test(
                request.headers.get('Accept-Language') ?? ''
            )
                ? 'tr'
                : 'en'
            return new Response(null, {
                headers: {
                    'Cache-Control': 'no-store',
                    'Location': `/${locale}/`,
                },
                status: 302,
            })
        }

        return env.ASSETS.fetch(request)
    },
} satisfies ExportedHandler<Env>
