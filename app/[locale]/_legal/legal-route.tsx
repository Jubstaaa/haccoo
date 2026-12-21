import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { LEGAL_UPDATED, parseLegalSections } from '@/lib/legal'
import { alternatesFor, EMAIL } from '@/lib/site'

import { Footer } from '../_components/footer'
import { Header } from '../_components/header'

interface LegalPageProps {
    locale: string
    namespace: 'privacy' | 'terms'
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

    return {
        alternates: alternatesFor(locale, `/${namespace}/`),
        description: t('description'),
        title: t('title'),
    }
}

async function LegalPage({ locale, namespace }: LegalPageProps) {
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    const t = await getTranslations({ locale, namespace })
    const tLegal = await getTranslations({ locale, namespace: 'legal' })
    const sections = parseLegalSections(t.raw('sections'))
    const isTranslation = locale !== routing.defaultLocale

    return (
        <>
            <Header />
            <main className="container mx-auto px-6 pt-32 pb-20">
                <article className="mx-auto max-w-3xl">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                        {t('title')}
                    </h1>
                    <p className="text-sm text-muted-foreground mb-10">
                        {t('effective', { date: LEGAL_UPDATED[namespace] })}
                    </p>
                    {isTranslation && (
                        <p className="text-sm text-muted-foreground leading-relaxed mb-10 rounded-xl border border-border bg-secondary/30 px-4 py-3">
                            {tLegal.rich('translationNotice', {
                                link: chunks => (
                                    <Link
                                        className="font-medium text-foreground underline underline-offset-4"
                                        href={`/${namespace}`}
                                        hrefLang={routing.defaultLocale}
                                        locale={routing.defaultLocale}>
                                        {chunks}
                                    </Link>
                                ),
                            })}
                        </p>
                    )}
                    <p className="text-muted-foreground leading-relaxed mb-10">
                        {t('intro')}
                    </p>

                    {sections.map(section => (
                        <section key={section.title} className="mb-10">
                            <h2 className="text-xl font-semibold mb-3">
                                {section.title}
                            </h2>
                            {section.paragraphs.map(paragraph => (
                                <p
                                    key={paragraph}
                                    className="text-muted-foreground leading-relaxed mb-3">
                                    {withEmailLink(paragraph)}
                                </p>
                            ))}
                            {section.items && (
                                <ul className="list-disc ps-6 space-y-2 text-muted-foreground">
                                    {section.items.map(item => (
                                        <li
                                            key={item}
                                            className="leading-relaxed">
                                            {withEmailLink(item)}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {section.links && (
                                <ul className="list-disc ps-6 space-y-2 text-muted-foreground">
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
    return text.split(EMAIL).flatMap((part, index) =>
        index === 0
            ? [part]
            : [
                  <a
                      key={index}
                      className="font-medium text-foreground underline underline-offset-4"
                      href={`mailto:${EMAIL}`}>
                      {EMAIL}
                  </a>,
                  part,
              ]
    )
}
