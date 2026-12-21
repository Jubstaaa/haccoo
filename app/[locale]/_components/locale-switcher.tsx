'use client'

import { Check, Languages } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { DropdownMenu } from 'radix-ui'

import { Button } from '@/components/ui/button'
import { LOCALES } from '@/i18n/locales'
import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

export function LocaleSwitcher() {
    const locale = useLocale()
    const pathname = usePathname()
    const t = useTranslations('header')

    return (
        <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
                <Button
                    aria-label={`${locale.toUpperCase()} ${t('language')}`}
                    className="border-0 bg-secondary/50 text-foreground hover:bg-secondary gap-1.5 px-3"
                    size="lg"
                    variant="secondary">
                    <Languages className="size-4" />
                    {locale.toUpperCase()}
                </Button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
                <DropdownMenu.Content
                    align="end"
                    className="z-[60] max-h-[min(80vh,32rem)] min-w-44 overflow-y-auto rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl"
                    sideOffset={8}>
                    {routing.locales.map(code => (
                        <DropdownMenu.Item key={code} asChild>
                            <Link
                                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none cursor-pointer data-[highlighted]:bg-secondary"
                                dir={LOCALES[code].rtl ? 'rtl' : 'ltr'}
                                href={pathname}
                                hrefLang={code}
                                lang={code}
                                locale={code}>
                                {LOCALES[code].name}
                                {code === locale && (
                                    <Check className="size-4 text-primary" />
                                )}
                            </Link>
                        </DropdownMenu.Item>
                    ))}
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    )
}
