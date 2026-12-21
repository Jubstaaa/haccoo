import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ArrowUpRight, Package } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { openSource } from '@/lib/content'

import { SectionHeader } from './section-header'

export async function OpenSource() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'openSource' })

    return (
        <section className="py-24 px-6 border-t border-border" id="open-source">
            <div className="container mx-auto max-w-6xl">
                <SectionHeader subtitle={t('subtitle')} title={t('title')} />

                <div
                    className={`grid gap-6 ${
                        openSource.length > 1
                            ? 'lg:grid-cols-2'
                            : 'max-w-3xl mx-auto'
                    }`}>
                    {openSource.map(project => (
                        <article
                            key={project.key}
                            className="group relative p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
                            <div
                                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                            />

                            <div className="relative">
                                <div className="flex items-center justify-between gap-4 mb-4">
                                    <div className="flex items-center gap-4">
                                        <Image
                                            alt=""
                                            className="w-14 h-14 rounded-xl"
                                            height={56}
                                            src={project.icon}
                                            width={56}
                                        />
                                        <h3 className="text-2xl font-bold font-mono">
                                            {t(`${project.key}.name`)}
                                        </h3>
                                    </div>
                                    <a
                                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                        href={project.repository}
                                        rel="noopener noreferrer"
                                        target="_blank">
                                        <FontAwesomeIcon
                                            className="w-4 h-4"
                                            icon={faGithub}
                                        />
                                        {t('github')}
                                    </a>
                                </div>

                                <p className="text-sm text-muted-foreground mb-4">
                                    {t(`${project.key}.description`)}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                                    {t('packages')}
                                </h4>
                                <ul className="flex flex-col gap-2">
                                    {project.packages.map(pkg => (
                                        <li key={pkg.name}>
                                            <a
                                                className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-sm font-mono hover:border-primary/50 hover:text-primary transition-colors"
                                                href={pkg.url}
                                                rel="noopener noreferrer"
                                                target="_blank">
                                                <span className="flex items-center gap-2">
                                                    <Package className="size-4" />
                                                    {pkg.name}
                                                </span>
                                                <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
