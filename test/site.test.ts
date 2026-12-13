import { describe, expect, it } from 'vitest'

import { alternatesFor, jsonLdScript, pageUrl } from '../lib/site'

describe('pageUrl', () => {
    it('joins the origin, locale and path', () => {
        expect(pageUrl('tr')).toBe('https://haccoo.dev/tr')
        expect(pageUrl('en', '/privacy/')).toBe(
            'https://haccoo.dev/en/privacy/'
        )
    })
})

describe('alternatesFor', () => {
    it('lists every locale plus x-default for the home page', () => {
        expect(alternatesFor('tr')).toEqual({
            canonical: 'https://haccoo.dev/tr',
            languages: {
                'en': 'https://haccoo.dev/en',
                'tr': 'https://haccoo.dev/tr',
                'x-default': 'https://haccoo.dev/en',
            },
        })
    })

    it('keeps the trailing slash of legal pages', () => {
        const { canonical, languages } = alternatesFor('en', '/terms/')

        expect(canonical).toBe('https://haccoo.dev/en/terms/')
        expect(languages.tr).toBe('https://haccoo.dev/tr/terms/')
        expect(languages['x-default']).toBe('https://haccoo.dev/en/terms/')
    })
})

describe('jsonLdScript', () => {
    it('escapes angle brackets so data cannot close the script tag', () => {
        const output = jsonLdScript({ name: '</script><b>' })

        expect(output).not.toContain('<')
        expect(JSON.parse(output)).toEqual({ name: '</script><b>' })
    })
})
