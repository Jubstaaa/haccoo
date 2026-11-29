import { setRequestLocale } from 'next-intl/server'

import { Contact } from './_components/Contact'
import { Footer } from './_components/Footer'
import { Header } from './_components/Header'
import { Hero } from './_components/Hero'
import { Projects } from './_components/Projects'
import { Team } from './_components/Team'

interface Props {
    params: Promise<{ locale: string }>
}

export default async function Home({ params }: Props) {
    const { locale } = await params
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    return (
        <>
            <Header />
            <main>
                <Hero />
                <Projects />
                <Team />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
