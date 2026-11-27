import type { Metadata } from 'next'

import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'
import { Geist, Geist_Mono } from 'next/font/google'

import { routing } from '@/i18n/routing'

import '../globals.css'
import { Providers } from './components/Providers'

const geistSans = Geist({
    subsets: ['latin'],
    variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
    subsets: ['latin'],
    variable: '--font-geist-mono',
})

const siteUrl = 'https://haccoo.dev'
const siteName = 'HACCOO'

export const dynamic = 'force-static'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'metadata' })

    const canonicalUrl = `${siteUrl}/${locale}`

    const alternateLanguages: Record<string, string> = {
        'x-default': `${siteUrl}/${routing.defaultLocale}`,
    }
    routing.locales.forEach(loc => {
        alternateLanguages[loc] = `${siteUrl}/${loc}`
    })

    return {
        alternates: {
            canonical: canonicalUrl,
            languages: alternateLanguages,
        },
        authors: [
            {
                name: 'Hakan Berk Balcılar',
                url: 'https://hakanberkbalcilar-com.vercel.app',
            },
            { name: 'İlker Balcılar', url: 'https://ilkerbalcilar.com' },
        ],
        creator: 'HACCOO',
        description: t('description'),
        keywords: t('keywords').split(', '),
        metadataBase: new URL(siteUrl),
        openGraph: {
            alternateLocale: locale === 'tr' ? 'en_US' : 'tr_TR',
            description: t('description'),
            images: [
                {
                    alt: t('title'),
                    height: 630,
                    url: `${siteUrl}/og-image.png`,
                    width: 1200,
                },
            ],
            locale: locale === 'tr' ? 'tr_TR' : 'en_US',
            siteName,
            title: t('title'),
            type: 'website',
            url: canonicalUrl,
        },
        publisher: 'HACCOO',
        robots: {
            follow: true,
            googleBot: {
                'follow': true,
                'index': true,
                'max-image-preview': 'large',
                'max-snippet': -1,
                'max-video-preview': -1,
            },
            index: true,
        },
        title: {
            default: t('title'),
            template: `%s | ${siteName}`,
        },
        twitter: {
            card: 'summary_large_image',
            creator: '@haccoodev',
            description: t('description'),
            images: [`${siteUrl}/og-image.png`],
            title: t('title'),
        },
    }
}

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }))
}

export default async function LocaleLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode
    params: Promise<{ locale: string }>
}>) {
    const { locale } = await params
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    const messages = await getMessages({ locale })
    const t = await getTranslations({ locale, namespace: 'metadata' })

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'address': {
            '@type': 'PostalAddress',
            'addressCountry': 'TR',
            'addressLocality': 'Istanbul',
        },
        'contactPoint': {
            '@type': 'ContactPoint',
            'contactType': 'customer service',
            'email': 'info@haccoo.dev',
        },
        'description': t('description'),
        'founders': [
            {
                '@type': 'Person',
                'jobTitle': 'Co-Founder & Mobile Developer',
                'name': 'Hakan Berk Balcılar',
                'url': 'https://hakanberkbalcilar-com.vercel.app',
            },
            {
                '@type': 'Person',
                'jobTitle': 'Co-Founder & Software Engineer',
                'name': 'İlker Balcılar',
                'url': 'https://ilkerbalcilar.com',
            },
        ],
        'name': 'HACCOO',
        'sameAs': [
            'https://www.instagram.com/haccoo.dev/',
            'https://github.com/hakanberkbalcilar',
            'https://github.com/Jubstaaa',
        ],
        'url': siteUrl,
    }

    return (
        <html lang={locale} suppressHydrationWarning>
            <head>
                <link
                    href="https://avatars.githubusercontent.com"
                    rel="preconnect"
                />
                <link
                    href="https://avatars.githubusercontent.com"
                    rel="dns-prefetch"
                />
                <script
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                    type="application/ld+json"
                />
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <NextIntlClientProvider locale={locale} messages={messages}>
                    <Providers>{children}</Providers>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
