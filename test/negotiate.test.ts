import { describe, expect, it } from 'vitest'

import { negotiateLocale, preferredLocale } from '../i18n/negotiate'

describe('preferredLocale', () => {
    it.each([
        [null, 'en'],
        ['', 'en'],
        ['*', 'en'],
        ['tr', 'tr'],
        ['TR-tr', 'tr'],
        ['tr-TR,tr;q=0.9,en;q=0.8', 'tr'],
        ['en-US,en;q=0.9,tr;q=0.8', 'en'],
        ['de,tr;q=0.5', 'de'],
        ['fr-FR,tr;q=0.5', 'tr'],
        ['fr-FR', 'en'],
        ['pt-PT', 'pt'],
        ['pt-BR,pt;q=0.9', 'pt'],
        ['zh-CN,zh;q=0.9', 'zh'],
        ['ja-JP', 'ja'],
        ['ar-SA', 'ar'],
        ['hi-IN,en;q=0.5', 'hi'],
        ['not a language!!', 'en'],
    ])('%s -> %s', (header, expected) => {
        expect(preferredLocale(header)).toBe(expected)
    })
})

describe('negotiateLocale', () => {
    it('lets a valid NEXT_LOCALE cookie win over Accept-Language', () => {
        expect(negotiateLocale('a=1; NEXT_LOCALE=tr', 'en')).toBe('tr')
    })

    it('ignores an unsupported cookie value', () => {
        expect(negotiateLocale('NEXT_LOCALE=xx', 'tr')).toBe('tr')
    })

    it('falls back to Accept-Language without a cookie', () => {
        expect(negotiateLocale(null, 'tr-TR')).toBe('tr')
    })

    it('falls back to the default for nothing usable', () => {
        expect(negotiateLocale(null, null)).toBe('en')
    })
})
