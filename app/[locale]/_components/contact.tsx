import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Mail, MapPin } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'

import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/site'

import { SectionHeader } from './section-header'

export async function Contact() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'contact' })

    return (
        <section className="py-24 px-6" id="contact">
            <div className="container mx-auto max-w-4xl">
                <SectionHeader subtitle={t('subtitle')} title={t('title')} />

                <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                    <a
                        className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
                        href={`mailto:${EMAIL}`}>
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
                            <Mail className="w-8 h-8 text-white" />
                        </div>
                        <div className="font-medium mb-1">{t('email')}</div>
                        <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            {EMAIL}
                        </div>
                    </a>

                    <div className="flex flex-col items-center text-center p-6 rounded-xl">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center mb-4">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div className="font-medium mb-1">{t('location')}</div>
                        <div className="text-sm text-muted-foreground">
                            {t('locationValue')}
                        </div>
                    </div>

                    <a
                        className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
                        href={INSTAGRAM_URL}
                        rel="noopener noreferrer"
                        target="_blank">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-500 to-indigo-500 flex items-center justify-center mb-4">
                            <FontAwesomeIcon
                                className="w-8 h-8 text-white"
                                icon={faInstagram}
                            />
                        </div>
                        <div className="font-medium mb-1">{t('instagram')}</div>
                        <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            {INSTAGRAM_HANDLE}
                        </div>
                    </a>
                </div>
            </div>
        </section>
    )
}
