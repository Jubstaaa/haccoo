'use client'

import { Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import * as React from 'react'

import { Button } from '@/components/ui/button'
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Link } from '@/i18n/navigation'

import { LocaleSwitcher } from './locale-switcher'
import { ThemeLogo } from './theme-logo'
import { ThemeToggle } from './theme-toggle'

const NAV = [
    { anchor: 'projects', key: 'projects' },
    { anchor: 'open-source', key: 'openSource' },
    { anchor: 'team', key: 'team' },
    { anchor: 'contact', key: 'contact' },
] as const

export function Header() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const t = useTranslations('header')

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled || isMobileMenuOpen
                    ? 'bg-background/80 backdrop-blur-md border-b border-border'
                    : 'bg-transparent'
            }`}>
            <Collapsible
                asChild
                open={isMobileMenuOpen}
                onOpenChange={setIsMobileMenuOpen}>
                <nav className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between relative">
                        <Link className="flex items-center" href="/">
                            <ThemeLogo />
                        </Link>

                        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                            {NAV.map(item => (
                                <Link
                                    key={item.key}
                                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                    href={`/#${item.anchor}`}>
                                    {t(`nav.${item.key}`)}
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <ThemeToggle />
                            <LocaleSwitcher />

                            <CollapsibleTrigger asChild>
                                <Button
                                    aria-label={t('toggleMenu')}
                                    className="border-0 bg-secondary/50 text-foreground hover:bg-secondary md:hidden"
                                    size="icon-lg"
                                    variant="secondary">
                                    {isMobileMenuOpen ? (
                                        <X className="size-5" />
                                    ) : (
                                        <Menu className="size-5" />
                                    )}
                                </Button>
                            </CollapsibleTrigger>
                        </div>
                    </div>

                    <CollapsibleContent className="md:hidden mt-4 pb-4 border-t border-border pt-4">
                        <div className="flex flex-col gap-4">
                            {NAV.map(item => (
                                <Link
                                    key={item.key}
                                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                                    href={`/#${item.anchor}`}
                                    onClick={() => {
                                        setIsMobileMenuOpen(false)
                                    }}>
                                    {t(`nav.${item.key}`)}
                                </Link>
                            ))}
                        </div>
                    </CollapsibleContent>
                </nav>
            </Collapsible>
        </header>
    )
}
