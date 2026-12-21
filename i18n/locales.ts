import type { routing } from './routing'

type Locale = (typeof routing.locales)[number]

interface LocaleInfo {
    /** The language's own name, shown in the language switcher. */
    name: string
    /** Open Graph locale (language_TERRITORY). */
    ogLocale: string
    /** Right-to-left script. */
    rtl?: true
}

export const LOCALES: Record<Locale, LocaleInfo> = {
    ar: { name: 'العربية', ogLocale: 'ar_AR', rtl: true },
    de: { name: 'Deutsch', ogLocale: 'de_DE' },
    en: { name: 'English', ogLocale: 'en_US' },
    es: { name: 'Español', ogLocale: 'es_ES' },
    hi: { name: 'हिन्दी', ogLocale: 'hi_IN' },
    it: { name: 'Italiano', ogLocale: 'it_IT' },
    ja: { name: '日本語', ogLocale: 'ja_JP' },
    ko: { name: '한국어', ogLocale: 'ko_KR' },
    pl: { name: 'Polski', ogLocale: 'pl_PL' },
    pt: { name: 'Português', ogLocale: 'pt_BR' },
    ru: { name: 'Русский', ogLocale: 'ru_RU' },
    tr: { name: 'Türkçe', ogLocale: 'tr_TR' },
    zh: { name: '简体中文', ogLocale: 'zh_CN' },
}

export function localeInfo(locale: string): LocaleInfo {
    return LOCALES[locale as Locale]
}
