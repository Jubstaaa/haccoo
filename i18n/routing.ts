import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
    defaultLocale: 'en',
    localePrefix: 'always',

    locales: [
        'en',
        'tr',
        'de',
        'es',
        'pt',
        'it',
        'pl',
        'ru',
        'ar',
        'hi',
        'zh',
        'ja',
        'ko',
    ],
})
