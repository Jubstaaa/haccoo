import { faApple, faGooglePlay } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ChevronRight } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { projects, type StoreLinks } from '@/lib/content'

import { SectionHeader } from './section-header'

const STORES = [
    { icon: faApple, key: 'ios' },
    { icon: faGooglePlay, key: 'android' },
] as const

interface StoreButtonsProps {
    labels: Record<keyof StoreLinks, { label: string; name: string }>
    stores: StoreLinks
}

export async function Projects() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'projects' })
    const storeLabels = {
        android: {
            label: t('stores.androidLabel'),
            name: t('stores.android'),
        },
        ios: { label: t('stores.iosLabel'), name: t('stores.ios') },
    }

    return (
        <section className="py-24 px-6" id="projects">
            <div className="container mx-auto max-w-6xl">
                <SectionHeader subtitle={t('subtitle')} title={t('title')} />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map(project => {
                        const Component = project.link ? 'a' : 'div'
                        const isInteractive = Boolean(
                            project.link ?? project.stores
                        )

                        return (
                            <Component
                                key={project.key}
                                {...(project.link
                                    ? {
                                          href: project.link,
                                          rel: 'noopener noreferrer',
                                          target: '_blank',
                                      }
                                    : {})}
                                className={`group relative p-6 rounded-2xl bg-card border border-border transition-all duration-300 ${
                                    isInteractive
                                        ? 'hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1'
                                        : ''
                                } ${project.link ? 'cursor-pointer' : 'cursor-default'}`}>
                                <div
                                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                                />

                                <div className="relative">
                                    <div className="flex items-start justify-between mb-4">
                                        <Image
                                            alt=""
                                            className="w-14 h-14 rounded-xl ring-1 ring-border"
                                            height={56}
                                            src={project.icon}
                                            width={56}
                                        />
                                        <span
                                            className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                                project.statusKey === 'active'
                                                    ? 'bg-emerald-700 text-white'
                                                    : 'bg-amber-700 text-white'
                                            }`}>
                                            {t(`status.${project.statusKey}`)}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                                        {t(`${project.key}.name`)}
                                    </h3>

                                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                                        {t(`${project.key}.description`)}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {project.stores && (
                                        <StoreButtons
                                            labels={storeLabels}
                                            stores={project.stores}
                                        />
                                    )}

                                    {project.link && (
                                        <div className="mt-4 flex items-center justify-end">
                                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all" />
                                        </div>
                                    )}
                                </div>
                            </Component>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

function StoreButtons({ labels, stores }: StoreButtonsProps) {
    return (
        <div className="mt-6 grid grid-cols-2 gap-2">
            {STORES.map(store => (
                <a
                    key={store.key}
                    aria-label={labels[store.key].label}
                    className="flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
                    href={stores[store.key]}
                    rel="noopener noreferrer"
                    target="_blank">
                    <FontAwesomeIcon className="w-4 h-4" icon={store.icon} />
                    {labels[store.key].name}
                </a>
            ))}
        </div>
    )
}
