'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import * as React from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'

import { Link } from '@/i18n/navigation'

import { LocaleSwitcher } from './LocaleSwitcher'
import { ThemeToggle } from './ThemeToggle'
import { useIsMounted } from './use-is-mounted'

export function Header() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const isMounted = useIsMounted()
    const { resolvedTheme } = useTheme()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const t = useTranslations('header.nav')

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const handleLinkClick = React.useCallback(() => {
        setIsMobileMenuOpen(false)
    }, [])

    const toggleMobileMenu = React.useCallback(() => {
        setIsMobileMenuOpen(prev => !prev)
    }, [])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled || isMobileMenuOpen
                    ? 'bg-background/80 backdrop-blur-md border-b border-border'
                    : 'bg-transparent'
            }`}>
            <nav className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between relative">
                    <Link className="flex items-center" href="/">
                        <Image
                            alt="HACCOO"
                            className="h-5 w-auto"
                            height={20}
                            priority
                            src={
                                isMounted && resolvedTheme === 'dark'
                                    ? '/logo_dark.webp'
                                    : '/logo_light.webp'
                            }
                            width={120}
                        />
                    </Link>

                    <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                        <Link
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            href="/#projects">
                            {t('projects')}
                        </Link>
                        <Link
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            href="/#team">
                            {t('team')}
                        </Link>
                        <Link
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            href="/#contact">
                            {t('contact')}
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <LocaleSwitcher />

                        <button
                            aria-label="Toggle menu"
                            className="md:hidden p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                            onClick={toggleMobileMenu}>
                            {isMobileMenuOpen ? (
                                <HiOutlineX className="w-5 h-5" />
                            ) : (
                                <HiOutlineMenu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>

                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
                        <div className="flex flex-col gap-4">
                            <Link
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                                href="/#projects"
                                onClick={handleLinkClick}>
                                {t('projects')}
                            </Link>
                            <Link
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                                href="/#team"
                                onClick={handleLinkClick}>
                                {t('team')}
                            </Link>
                            <Link
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                                href="/#contact"
                                onClick={handleLinkClick}>
                                {t('contact')}
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}
