import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Globe, Mail } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { team } from '@/lib/content'

import { SectionHeader } from './section-header'

export async function Team() {
    const locale = await getLocale()
    const t = await getTranslations({ locale, namespace: 'team' })

    return (
        <section className="py-24 px-6 bg-secondary/30" id="team">
            <div className="container mx-auto max-w-6xl">
                <SectionHeader subtitle={t('subtitle')} title={t('title')} />

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {team.map((member, index) => (
                        <div
                            className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
                            key={member.key}>
                            <div
                                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                            />

                            <div className="relative">
                                <div className="mb-6">
                                    <Image
                                        alt={t(`members.${member.key}.name`)}
                                        className="w-20 h-20 rounded-full object-cover ring-2 ring-border"
                                        height={80}
                                        priority={index === 0}
                                        src={member.avatar}
                                        width={80}
                                    />
                                </div>

                                <h3 className="text-2xl font-bold mb-2">
                                    {t(`members.${member.key}.name`)}
                                </h3>
                                <p className="text-sm font-semibold text-primary mb-4">
                                    {t(`members.${member.key}.role`)}
                                </p>

                                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                    {t(`members.${member.key}.bio`)}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {member.skills.map(skill => (
                                        <span
                                            className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                                            key={skill}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <a
                                        className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                                        href={member.github}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        title={t('social.github')}>
                                        <FontAwesomeIcon
                                            className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors"
                                            icon={faGithub}
                                        />
                                    </a>
                                    <a
                                        className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                                        href={member.linkedin}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        title={t('social.linkedin')}>
                                        <FontAwesomeIcon
                                            className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors"
                                            icon={faLinkedin}
                                        />
                                    </a>
                                    {member.website && (
                                        <a
                                            className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                                            href={member.website}
                                            rel="noopener noreferrer"
                                            target="_blank"
                                            title={t('social.website')}>
                                            <Globe className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors" />
                                        </a>
                                    )}
                                    <a
                                        className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                                        href={`mailto:${member.email}`}
                                        title={t('social.email')}>
                                        <Mail className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
