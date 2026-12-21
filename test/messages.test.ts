import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { LOCALES } from '../i18n/locales'
import { routing } from '../i18n/routing'
import { parseLegalSections } from '../lib/legal'
import { EMAIL } from '../lib/site'

type Json = Json[] | string | { [key: string]: Json }

function leaves(value: Json): string[] {
    if (typeof value === 'string') {
        return [value]
    }

    return (Array.isArray(value) ? value : Object.values(value)).flatMap(leaves)
}

function load(locale: string): Record<string, Json> {
    return JSON.parse(
        readFileSync(
            new URL(`../messages/${locale}.json`, import.meta.url),
            'utf8'
        )
    ) as Record<string, Json>
}

/** Every leaf path, with list items numbered, so two files can be compared. */
function shape(value: Json, path = ''): string[] {
    if (typeof value === 'string') {
        return [path]
    }

    const entries = Array.isArray(value)
        ? value.map((item, index) => [String(index), item] as const)
        : Object.entries(value)

    return entries.flatMap(([key, item]) => shape(item, `${path}.${key}`))
}

const base = load(routing.defaultLocale)
const others = routing.locales.filter(
    locale => locale !== routing.defaultLocale
)

describe('messages', () => {
    it('has locale info for every routed locale', () => {
        expect(Object.keys(LOCALES).sort()).toEqual([...routing.locales].sort())
    })

    it.each(others)('%s has the same keys as the default locale', locale => {
        expect(shape(load(locale))).toEqual(shape(base))
    })

    it.each(others)('%s keeps placeholders, links and the email', locale => {
        const messages = load(locale)
        const original = leaves(base)
        const translated = leaves(messages)

        original.forEach((text, index) => {
            const target = translated[index] ?? ''

            for (const tag of text.match(/<\/?\w+>/g) ?? []) {
                expect(target).toContain(tag)
            }

            for (const placeholder of text.match(/\{[^}]+\}/g) ?? []) {
                expect(target).toContain(placeholder)
            }

            expect(target.split(EMAIL).length).toBe(text.split(EMAIL).length)
            expect(target.trim()).not.toBe('')
        })

        for (const namespace of ['privacy', 'terms'] as const) {
            const page = messages[namespace] as Record<string, Json>
            const sections = parseLegalSections(page.sections)
            const baseSections = parseLegalSections(
                (base[namespace] as Record<string, Json>).sections
            )

            expect(
                sections.flatMap(s => s.links ?? []).map(l => l.href)
            ).toEqual(baseSections.flatMap(s => s.links ?? []).map(l => l.href))
            expect(new Set(sections.map(s => s.title)).size).toBe(
                sections.length
            )
        }
    })
})
