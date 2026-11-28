import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { routing } from '@/i18n/routing'

import { Footer } from './Footer'
import { Header } from './Header'

const siteUrl = 'https://haccoo.dev'
const email = 'info@haccoo.dev'

interface LegalPageProps {
    locale: string
    namespace: 'privacy' | 'terms'
}

interface Section {
    items?: string[]
    links?: { href: string; label: string }[]
    paragraphs: string[]
    title: string
}

export function createLegalRoute(namespace: LegalPageProps['namespace']) {
    interface Props {
        params: Promise<{ locale: string }>
    }

    return {
        generateMetadata: async ({ params }: Props): Promise<Metadata> => {
            const { locale } = await params
            return generateLegalMetadata({ locale, namespace })
        },
        Page: async ({ params }: Props) => {
            const { locale } = await params
            return <LegalPage locale={locale} namespace={namespace} />
        },
    }
}

async function generateLegalMetadata({
    locale,
    namespace,
}: LegalPageProps): Promise<Metadata> {
    const t = await getTranslations({
        locale,
        namespace: `${namespace}.metadata`,
    })

    const languages: Record<string, string> = {
        'x-default': `${siteUrl}/${routing.defaultLocale}/${namespace}/`,
    }
    routing.locales.forEach(loc => {
        languages[loc] = `${siteUrl}/${loc}/${namespace}/`
    })

    return {
        alternates: {
            canonical: `${siteUrl}/${locale}/${namespace}/`,
            languages,
        },
        description: t('description'),
        title: t('title'),
    }
}

async function LegalPage({ locale, namespace }: LegalPageProps) {
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    const t = await getTranslations({ locale, namespace })
    const sections = t.raw('sections') as Section[]

    return (
        <>
            <Header />
            <main className="container mx-auto px-6 pt-32 pb-20">
                <article className="mx-auto max-w-3xl">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                        {t('title')}
                    </h1>
                    <p className="text-sm text-muted-foreground mb-10">
                        {t('effective')}
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-10">
                        {t('intro')}
                    </p>

                    {sections.map(section => (
                        <section className="mb-10" key={section.title}>
                            <h2 className="text-xl font-semibold mb-3">
                                {section.title}
                            </h2>
                            {section.paragraphs.map(paragraph => (
                                <p
                                    className="text-muted-foreground leading-relaxed mb-3"
                                    key={paragraph}>
                                    {withEmailLink(paragraph)}
                                </p>
                            ))}
                            {section.items && (
                                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                                    {section.items.map(item => (
                                        <li
                                            className="leading-relaxed"
                                            key={item}>
                                            {withEmailLink(item)}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {section.links && (
                                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                                    {section.links.map(link => (
                                        <li key={link.href}>
                                            <a
                                                className="font-medium text-foreground underline underline-offset-4"
                                                href={link.href}
                                                rel="noopener noreferrer"
                                                target="_blank">
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}
                </article>
            </main>
            <Footer />
        </>
    )
}

function withEmailLink(text: string) {
    return text.split(email).flatMap((part, index) =>
        index === 0
            ? [part]
            : [
                  <a
                      className="font-medium text-foreground underline underline-offset-4"
                      href={`mailto:${email}`}
                      key={index}>
                      {email}
                  </a>,
                  part,
              ]
    )
}
