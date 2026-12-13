import { describe, expect, it } from 'vitest'

import worker from './index'

const ASSETS = {
    fetch: () => Promise.resolve(new Response('asset')),
} as unknown as Fetcher

function run(url: string, headers: Record<string, string> = {}) {
    return worker.fetch(new Request(url, { headers }), { ASSETS })
}

describe('worker', () => {
    it('redirects / to the negotiated locale without caching', async () => {
        const res = await run('https://haccoo.dev/', {
            'Accept-Language': 'tr',
        })

        expect(res.status).toBe(302)
        expect(res.headers.get('Location')).toBe('/tr/')
        expect(res.headers.get('Cache-Control')).toBe('no-store')
        expect(res.headers.get('Vary')).toBe('Accept-Language, Cookie')
    })

    it('prefers the locale cookie', async () => {
        const res = await run('https://haccoo.dev/', {
            'Accept-Language': 'en',
            'Cookie': 'NEXT_LOCALE=tr',
        })

        expect(res.headers.get('Location')).toBe('/tr/')
    })

    it('falls back to the default locale', async () => {
        const res = await run('https://haccoo.dev/')

        expect(res.headers.get('Location')).toBe('/en/')
    })

    it('passes other requests to the assets', async () => {
        const res = await run('https://haccoo.dev/en/')

        expect(await res.text()).toBe('asset')
    })

    it('redirects a page path without its trailing slash permanently', async () => {
        const res = await run('https://haccoo.dev/en/privacy?ref=x')

        expect(res.status).toBe(308)
        expect(res.headers.get('Location')).toBe(
            'https://haccoo.dev/en/privacy/?ref=x'
        )
    })

    it('passes files to the assets', async () => {
        const res = await run('https://haccoo.dev/sitemap.xml')

        expect(await res.text()).toBe('asset')
    })
})
