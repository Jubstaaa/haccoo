'use client'

import { useTheme } from 'next-themes'
import * as React from 'react'
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi'

import { useIsMounted } from './use-is-mounted'

export function ThemeToggle() {
    const { setTheme, theme } = useTheme()
    const mounted = useIsMounted()

    if (!mounted) {
        return <button className="p-2 rounded-lg bg-secondary/50 w-10 h-10" />
    }

    return (
        <button
            aria-label="Toggle theme"
            className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            onClick={() => {
                setTheme(theme === 'dark' ? 'light' : 'dark')
            }}>
            {theme === 'dark' ? (
                <HiOutlineSun className="w-5 h-5" />
            ) : (
                <HiOutlineMoon className="w-5 h-5" />
            )}
        </button>
    )
}
