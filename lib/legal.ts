import { z } from 'zod'

const sectionSchema = z.object({
    items: z.array(z.string()).optional(),
    links: z.array(z.object({ href: z.url(), label: z.string() })).optional(),
    paragraphs: z.array(z.string()).min(1),
    title: z.string().min(1),
})

const sectionsSchema = z.array(sectionSchema).min(1)

export const LEGAL_UPDATED = {
    privacy: new Date('2026-10-23T00:00:00Z'),
    terms: new Date('2026-11-05T00:00:00Z'),
}

export type LegalSection = z.infer<typeof sectionSchema>

export function parseLegalSections(raw: unknown): LegalSection[] {
    return sectionsSchema.parse(raw)
}
