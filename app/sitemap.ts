import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { LEGAL_UPDATED } from '@/lib/legal'
import { pageUrl } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    return routing.locales.flatMap(locale => [
        {
            changeFrequency: 'weekly' as const,
            priority: locale === routing.defaultLocale ? 1 : 0.9,
            url: pageUrl(locale, '/'),
        },
        ...(['privacy', 'terms'] as const).map(page => ({
            changeFrequency: 'yearly' as const,
            lastModified: LEGAL_UPDATED[page],
            priority: 0.3,
            url: pageUrl(locale, `/${page}/`),
        })),
    ])
}
