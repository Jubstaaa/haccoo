'use client'

import { config } from '@fortawesome/fontawesome-svg-core'
import { ThemeProvider } from 'next-themes'

config.autoAddCss = false

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
        </ThemeProvider>
    )
}
