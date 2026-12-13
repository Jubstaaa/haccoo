import { routing } from '../i18n/routing'

export const SITE_URL = 'https://haccoo.dev'
export const SITE_NAME = 'HACCOO'
export const EMAIL = 'info@haccoo.dev'
export const INSTAGRAM_URL = 'https://www.instagram.com/haccoo.dev/'
export const INSTAGRAM_HANDLE = '@haccoo.dev'

export function alternatesFor(locale: string, path = '') {
    const languages: Record<string, string> = {
        'x-default': pageUrl(routing.defaultLocale, path),
    }

    for (const code of routing.locales) {
        languages[code] = pageUrl(code, path)
    }

    return { canonical: pageUrl(locale, path), languages }
}

export function jsonLdScript(data: unknown) {
    return JSON.stringify(data).replaceAll('<', '\\u003c')
}

export function pageUrl(locale: string, path = '') {
    return `${SITE_URL}/${locale}${path}`
}
