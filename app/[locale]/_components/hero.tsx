import { getLocale, getTranslations } from 'next-intl/server'

import { projects } from '@/lib/content'

export async function Hero() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'hero' })

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-[hsl(var(--brand-primary)_/_0.05)]" />

            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[hsl(var(--brand-primary)_/_0.1)] rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[hsl(var(--brand-secondary)_/_0.1)] rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="container relative z-10 mx-auto px-6 py-32">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in-up">
                        {t('title.part1')}{' '}
                        <span className="bg-gradient-to-r from-[hsl(var(--brand-primary))] via-[hsl(var(--brand-secondary))] to-[hsl(var(--brand-accent))] bg-clip-text text-transparent">
                            {t('title.highlight')}
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-fade-in-up delay-200">
                        {t('subtitle')}
                    </p>

                    <div className="flex justify-center animate-fade-in-up delay-300">
                        <a
                            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-all hover:scale-105"
                            href="#projects">
                            {t('cta.primary')}
                        </a>
                    </div>

                    <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up delay-500">
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-2">
                                {projects.length}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {t('stats.projects')}
                            </div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-2">
                                100%
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {t('stats.satisfaction')}
                            </div>
                        </div>
                        <div className="col-span-2 md:col-span-1">
                            <div className="text-3xl md:text-4xl font-bold mb-2">
                                ∞
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {t('stats.creativity')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
                    <div className="w-1 h-2 rounded-full bg-muted-foreground/30" />
                </div>
            </div>
        </section>
    )
}
