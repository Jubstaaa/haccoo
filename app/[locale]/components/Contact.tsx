import { getLocale, getTranslations } from 'next-intl/server'
import { FaInstagram } from 'react-icons/fa'
import { HiOutlineLocationMarker, HiOutlineMail } from 'react-icons/hi'

export async function Contact() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'contact' })

    return (
        <section className="py-24 px-6" id="contact">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        {t('title')}
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {t('subtitle')}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                    <a
                        className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
                        href="mailto:info@haccoo.dev">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
                            <HiOutlineMail className="w-8 h-8 text-white" />
                        </div>
                        <div className="font-medium mb-1">{t('email')}</div>
                        <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            info@haccoo.dev
                        </div>
                    </a>

                    <div className="flex flex-col items-center text-center p-6 rounded-xl">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center mb-4">
                            <HiOutlineLocationMarker className="w-8 h-8 text-white" />
                        </div>
                        <div className="font-medium mb-1">{t('location')}</div>
                        <div className="text-sm text-muted-foreground">
                            {t('locationValue')}
                        </div>
                    </div>

                    <a
                        className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
                        href="https://www.instagram.com/haccoo.dev/"
                        rel="noopener noreferrer"
                        target="_blank">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-500 to-indigo-500 flex items-center justify-center mb-4">
                            <FaInstagram className="w-8 h-8 text-white" />
                        </div>
                        <div className="font-medium mb-1">{t('instagram')}</div>
                        <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            @haccoo.dev
                        </div>
                    </a>
                </div>
            </div>
        </section>
    )
}
