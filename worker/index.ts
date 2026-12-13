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

        if (isPagePathWithoutSlash(url.pathname)) {
            return Response.redirect(
                `${url.origin}${url.pathname}/${url.search}`,
                308
            )
        }

        return env.ASSETS.fetch(request)
    },
} satisfies ExportedHandler<Env>

function isPagePathWithoutSlash(pathname: string): boolean {
    return !pathname.endsWith('/') && !pathname.split('/').at(-1)?.includes('.')
}
