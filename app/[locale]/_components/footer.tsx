'use client'

import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/site'

import { ThemeLogo } from './theme-logo'

export function Footer() {
    const currentYear = new Date().getFullYear()
    const t = useTranslations('footer')
    const tContact = useTranslations('contact')

    return (
        <footer className="border-t border-border bg-secondary/20">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-2">
                        <Link className="inline-block mb-4" href="/">
                            <ThemeLogo />
                        </Link>
                        <p className="text-sm text-muted-foreground max-w-md">
                            {t('description')}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">
                            {t('quickLinks')}
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    href="/#projects">
                                    {t('links.projects')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    href="/#team">
                                    {t('links.team')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    href="/#contact">
                                    {t('links.contact')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    href="/privacy">
                                    {t('links.privacy')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    href="/terms">
                                    {t('links.terms')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">
                            {t('links.contact')}
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    href={`mailto:${EMAIL}`}>
                                    {EMAIL}
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                                    href={INSTAGRAM_URL}
                                    rel="noopener noreferrer"
                                    target="_blank">
                                    <FontAwesomeIcon
                                        className="w-4 h-4"
                                        icon={faInstagram}
                                    />
                                    {INSTAGRAM_HANDLE}
                                </a>
                            </li>
                            <li>
                                <span className="text-sm text-muted-foreground">
                                    {tContact('locationValue')}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-border text-center">
                    <p className="text-sm text-muted-foreground">
                        © {currentYear} HACCOO. {t('rights')}
                    </p>
                </div>
            </div>
        </footer>
    )
}
