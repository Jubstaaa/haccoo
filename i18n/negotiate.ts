import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

import { routing } from './routing'

export function preferredLocale(acceptLanguage: null | string): string {
    const languages = new Negotiator({
        headers: { 'accept-language': acceptLanguage ?? '' },
    })
        .languages()
        .filter(tag => tag !== '*')
    try {
        return match(languages, routing.locales, routing.defaultLocale)
    } catch {
        return routing.defaultLocale
    }
}
