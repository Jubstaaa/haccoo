import type { StaticImageData } from 'next/image'

import crazyTruckDriverIcon from '@/app/assets/projects/crazy-truck-driver.webp'
import dataXIcon from '@/app/assets/projects/data-x.webp'
import haccooIcon from '@/app/assets/projects/haccoo.webp'
import medievalAgeIcon from '@/app/assets/projects/medieval-age.webp'
import timeLoopMoversIcon from '@/app/assets/projects/time-loop-movers.webp'
import waqtIcon from '@/app/assets/projects/waqt.webp'
import wrongFactoryIcon from '@/app/assets/projects/wrong-factory.webp'
import hakanAvatar from '@/app/assets/team/hakan.webp'
import ilkerAvatar from '@/app/assets/team/ilker.webp'

export interface StoreLinks {
    android: string
    ios: string
}

interface OpenSourcePackage {
    name: string
    url: string
}

interface OpenSourceProject {
    gradient: string
    icon: StaticImageData
    key: string
    packages: OpenSourcePackage[]
    repository: string
    tags: string[]
}

interface Project {
    gradient: string
    icon: StaticImageData
    key: string
    link: null | string
    statusKey: 'active' | 'development'
    stores: null | StoreLinks
    tags: string[]
}

interface TeamMember {
    avatar: StaticImageData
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
        icon: waqtIcon,
        key: 'waqt',
        link: 'https://waqt.haccoo.dev',
        statusKey: 'active',
        stores: null,
        tags: ['Mobile', 'Flutter', 'Dart', 'Firebase'],
    },
    {
        gradient: 'from-emerald-500 to-teal-500',
        icon: haccooIcon,
        key: 'haccoo',
        link: 'https://haccoo.dev',
        statusKey: 'active',
        stores: null,
        tags: ['Web', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    },
    {
        gradient: 'from-amber-500 to-orange-600',
        icon: medievalAgeIcon,
        key: 'medievalAge',
        link: null,
        statusKey: 'active',
        stores: {
            android:
                'https://play.google.com/store/apps/details?id=com.haccoo.medievalage',
            ios: 'https://apps.apple.com/app/medieval-age/id6821581717',
        },
        tags: ['Mobile', 'Game', 'Strategy', 'RPG'],
    },
    {
        gradient: 'from-red-500 to-yellow-500',
        icon: crazyTruckDriverIcon,
        key: 'crazyTruckDriver',
        link: null,
        statusKey: 'active',
        stores: {
            android:
                'https://play.google.com/store/apps/details?id=com.haccoo.crazytruckdriver',
            ios: 'https://apps.apple.com/app/crazy-truck-driver/id6830217946',
        },
        tags: ['Mobile', 'Game', 'Flame', 'Driving'],
    },
    {
        gradient: 'from-lime-500 to-green-600',
        icon: wrongFactoryIcon,
        key: 'wrongFactory',
        link: null,
        statusKey: 'active',
        stores: {
            android:
                'https://play.google.com/store/apps/details?id=com.haccoo.wrongfactory',
            ios: 'https://apps.apple.com/app/wrong-factory/id6830218150',
        },
        tags: ['Mobile', 'Game', 'Puzzle', 'Flutter'],
    },
    {
        gradient: 'from-indigo-500 to-violet-500',
        icon: timeLoopMoversIcon,
        key: 'timeLoopMovers',
        link: null,
        statusKey: 'development',
        stores: null,
        tags: ['Mobile', 'Game', 'Flame', 'Puzzle'],
    },
]

export const openSource: OpenSourceProject[] = [
    {
        gradient: 'from-orange-500 to-rose-500',
        icon: dataXIcon,
        key: 'dataX',
        packages: [
            {
                name: 'data_x_flutter',
                url: 'https://pub.dev/packages/data_x_flutter',
            },
            {
                name: 'data_x_core',
                url: 'https://pub.dev/packages/data_x_core',
            },
            {
                name: 'data_x_generator',
                url: 'https://pub.dev/packages/data_x_generator',
            },
        ],
        repository: 'https://github.com/hakanberkbalcilar/data_x',
        tags: ['Dart', 'Flutter', 'Rust', 'Database'],
    },
]

export const team: TeamMember[] = [
    {
        avatar: hakanAvatar,
        github: 'https://github.com/hakanberkbalcilar',
        gradient: 'from-blue-500 to-cyan-500',
        key: 'hakan',
        linkedin: 'https://www.linkedin.com/in/hakanberkbalcilar/',
        skills: ['Flutter', 'Kotlin', '.NET Core', 'REST API', 'SQL/NoSQL'],
        website: 'https://hakanberkbalcilar-com.vercel.app',
    },
    {
        avatar: ilkerAvatar,
        github: 'https://github.com/Jubstaaa',
        gradient: 'from-purple-500 to-pink-500',
        key: 'ilker',
        linkedin: 'https://www.linkedin.com/in/ilker-balcilar/',
        skills: ['Node.js', 'React', 'Next.js', 'TypeScript', 'PostgreSQL'],
        website: 'https://ilkerbalcilar.com',
    },
]
