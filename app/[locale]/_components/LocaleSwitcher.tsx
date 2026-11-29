'use client'

import { useLocale } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

export function LocaleSwitcher() {
    const locale = useLocale()
    const pathname = usePathname()

    return (
        <div className="flex items-center gap-1">
            {routing.locales.map(code => (
                <Link
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        locale === code
                            ? 'bg-foreground text-background'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                    }`}
                    href={pathname}
                    key={code}
                    locale={code}>
                    {code.toUpperCase()}
                </Link>
            ))}
        </div>
    )
}
