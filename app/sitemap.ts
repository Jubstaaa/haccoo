import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { pageUrl } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date()

    return routing.locales.flatMap(locale => [
        {
            changeFrequency: 'weekly' as const,
            lastModified,
            priority: locale === routing.defaultLocale ? 1 : 0.9,
            url: pageUrl(locale, '/'),
        },
        ...['privacy', 'terms'].map(page => ({
            changeFrequency: 'yearly' as const,
            lastModified,
            priority: 0.3,
            url: pageUrl(locale, `/${page}/`),
        })),
    ])
}
