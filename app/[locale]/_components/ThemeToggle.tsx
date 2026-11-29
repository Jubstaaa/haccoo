'use client'

import { useTheme } from 'next-themes'
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi'

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()

    return (
        <button
            aria-label="Toggle theme"
            className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            onClick={() => {
                setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }}>
            <HiOutlineSun className="hidden w-5 h-5 dark:block" />
            <HiOutlineMoon className="w-5 h-5 dark:hidden" />
        </button>
    )
}
