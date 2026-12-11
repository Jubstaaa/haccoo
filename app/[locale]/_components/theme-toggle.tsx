'use client'

import { Moon, Sun } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    const t = useTranslations('header')

    return (
        <Button
            aria-label={t('toggleTheme')}
            className="border-0 bg-secondary/50 text-foreground hover:bg-secondary"
            onClick={() => {
                setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }}
            size="icon-lg"
            variant="secondary">
            <Sun className="hidden size-5 dark:block" />
            <Moon className="size-5 dark:hidden" />
        </Button>
    )
}
