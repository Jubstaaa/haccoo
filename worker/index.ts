import { negotiateLocale } from '../i18n/negotiate'

export default {
    async fetch(request, env) {
        const url = new URL(request.url)

        if (url.pathname === '/') {
            return new Response(null, {
                headers: {
                    'Cache-Control': 'no-store',
                    'Location': `/${negotiateLocale(request.headers.get('Cookie'), request.headers.get('Accept-Language'))}/`,
                    'Vary': 'Accept-Language, Cookie',
                },
                status: 302,
            })
        }

        return env.ASSETS.fetch(request)
    },
} satisfies ExportedHandler<Env>
