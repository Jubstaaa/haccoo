import { getLocale, getTranslations } from 'next-intl/server'
import { HiChevronRight } from 'react-icons/hi'

import { projects } from '@/lib/content'

import { SectionHeader } from './section-header'

export async function Projects() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'projects' })

    return (
        <section className="py-24 px-6" id="projects">
            <div className="container mx-auto max-w-6xl">
                <SectionHeader subtitle={t('subtitle')} title={t('title')} />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map(project => {
                        const Component = project.link ? 'a' : 'div'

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
                                    project.link
                                        ? 'hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer'
                                        : 'cursor-default'
                                }`}>
                                <div
                                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                                />

                                <div className="relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <span
                                            className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                                project.statusKey === 'active'
                                                    ? 'bg-emerald-500 text-white'
                                                    : 'bg-amber-500 text-white'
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
                                                className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                                                key={tag}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {project.link && (
                                        <div className="mt-4 flex items-center justify-end">
                                            <HiChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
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
