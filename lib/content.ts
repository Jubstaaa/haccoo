import type { StaticImageData } from 'next/image'

import hakanAvatar from '@/app/assets/team/hakan.webp'
import ilkerAvatar from '@/app/assets/team/ilker.webp'

interface Project {
    gradient: string
    key: string
    link: null | string
    statusKey: 'active' | 'development'
    tags: string[]
}

interface TeamMember {
    avatar: StaticImageData
    email: string
    github: string
    gradient: string
    key: string
    linkedin: string
    skills: string[]
    website: null | string
}

export const projects: Project[] = [
    {
        gradient: 'from-blue-500 to-cyan-500',
        key: 'waqt',
        link: 'https://waqt.haccoo.dev',
        statusKey: 'active',
        tags: ['Mobile', 'Flutter', 'Dart', 'Firebase'],
    },
    {
        gradient: 'from-emerald-500 to-teal-500',
        key: 'haccoo',
        link: 'https://haccoo.dev',
        statusKey: 'active',
        tags: ['Web', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    },
    {
        gradient: 'from-purple-500 to-pink-500',
        key: 'dreamlio',
        link: null,
        statusKey: 'development',
        tags: ['Mobile', 'Flutter', 'AI', 'Firebase'],
    },
    {
        gradient: 'from-amber-500 to-orange-600',
        key: 'medievalAge',
        link: null,
        statusKey: 'development',
        tags: ['Mobile', 'Game', 'Strategy', 'RPG'],
    },
]

export const team: TeamMember[] = [
    {
        avatar: hakanAvatar,
        email: 'hakanberkbalcilar@gmail.com',
        github: 'https://github.com/hakanberkbalcilar',
        gradient: 'from-blue-500 to-cyan-500',
        key: 'hakan',
        linkedin: 'https://www.linkedin.com/in/hakanberkbalcilar/',
        skills: ['Flutter', 'Kotlin', '.NET Core', 'REST API', 'SQL/NoSQL'],
        website: 'https://hakanberkbalcilar-com.vercel.app',
    },
    {
        avatar: ilkerAvatar,
        email: 'ilkerbalcilar@gmail.com',
        github: 'https://github.com/Jubstaaa',
        gradient: 'from-purple-500 to-pink-500',
        key: 'ilker',
        linkedin: 'https://www.linkedin.com/in/ilker-balcilar/',
        skills: ['Node.js', 'React', 'Next.js', 'TypeScript', 'PostgreSQL'],
        website: 'https://ilkerbalcilar.com',
    },
]
