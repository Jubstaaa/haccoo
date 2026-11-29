import { describe, expect, it } from 'vitest'

import worker from './index'

const ASSETS = {
    fetch: () => Promise.resolve(new Response('asset')),
} as unknown as Fetcher

function run(url: string, headers: Record<string, string> = {}) {
    return worker.fetch(new Request(url, { headers }), { ASSETS })
}

describe('worker', () => {
    it('redirects www to the apex host permanently, keeping path and query', async () => {
        const res = await run('https://www.haccoo.dev/en/privacy/?a=1')
        expect(res.status).toBe(301)
        expect(res.headers.get('Location')).toBe(
            'https://haccoo.dev/en/privacy/?a=1'
        )
    })

    it('redirects / to the negotiated locale without caching', async () => {
        const res = await run('https://haccoo.dev/', {
            'Accept-Language': 'tr',
        })
        expect(res.status).toBe(302)
        expect(res.headers.get('Location')).toBe('/tr/')
        expect(res.headers.get('Cache-Control')).toBe('no-store')
        expect(res.headers.get('Vary')).toBe('Accept-Language')
    })

    it('falls back to the default locale', async () => {
        const res = await run('https://haccoo.dev/')
        expect(res.headers.get('Location')).toBe('/en/')
    })

    it('passes other requests to the assets', async () => {
        const res = await run('https://haccoo.dev/en/')
        expect(await res.text()).toBe('asset')
    })
})
