import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { LEGAL_UPDATED } from '@/lib/legal'
import { alternatesFor } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    return routing.locales.flatMap(locale => [
        {
            ...entry(locale, '/'),
            changeFrequency: 'weekly' as const,
            priority: locale === routing.defaultLocale ? 1 : 0.9,
        },
        ...(['privacy', 'terms'] as const).map(page => ({
            ...entry(locale, `/${page}/`),
            changeFrequency: 'yearly' as const,
            lastModified: LEGAL_UPDATED[page],
            priority: 0.3,
        })),
    ])
}

function entry(locale: string, path: string) {
    const { canonical, languages } = alternatesFor(locale, path)

    return { alternates: { languages }, url: canonical }
}
