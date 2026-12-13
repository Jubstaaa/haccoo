import { describe, expect, it } from 'vitest'

import { parseLegalSections } from '../lib/legal'
import en from '../messages/en.json'
import tr from '../messages/tr.json'

const NAMESPACES = ['privacy', 'terms'] as const

describe('parseLegalSections', () => {
    it.each(['not an array', [], [{ title: 'T' }], [{ paragraphs: ['p'] }]])(
        'rejects %j',
        raw => {
            expect(() => parseLegalSections(raw)).toThrow()
        }
    )

    it('accepts a section with items and links', () => {
        const [section] = parseLegalSections([
            {
                items: ['i'],
                links: [{ href: 'https://example.com', label: 'L' }],
                paragraphs: ['p'],
                title: 'T',
            },
        ])

        expect(section?.links).toHaveLength(1)
    })
})

describe.each(NAMESPACES)('%s sections', namespace => {
    const english = parseLegalSections(en[namespace].sections)
    const turkish = parseLegalSections(tr[namespace].sections)

    it('keeps en and tr aligned section by section', () => {
        expect(turkish).toHaveLength(english.length)
        english.forEach((section, index) => {
            const other = turkish[index]

            expect(other?.paragraphs).toHaveLength(section.paragraphs.length)
            expect(other?.items?.length).toBe(section.items?.length)
            expect(other?.links?.map(l => l.href)).toEqual(
                section.links?.map(l => l.href)
            )
        })
    })
})
