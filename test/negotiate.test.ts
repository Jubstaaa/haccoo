import { describe, expect, it } from 'vitest'

import { preferredLocale } from '../i18n/negotiate'

describe('preferredLocale', () => {
    it.each([
        [null, 'en'],
        ['', 'en'],
        ['*', 'en'],
        ['tr', 'tr'],
        ['TR-tr', 'tr'],
        ['tr-TR,tr;q=0.9,en;q=0.8', 'tr'],
        ['en-US,en;q=0.9,tr;q=0.8', 'en'],
        ['de,tr;q=0.5', 'tr'],
        ['fr-FR', 'en'],
        ['not a language!!', 'en'],
    ])('%s -> %s', (header, expected) => {
        expect(preferredLocale(header)).toBe(expected)
    })
})
