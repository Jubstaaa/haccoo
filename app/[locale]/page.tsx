import { setRequestLocale } from 'next-intl/server'

import { Contact } from './_components/contact'
import { Footer } from './_components/footer'
import { Header } from './_components/header'
import { Hero } from './_components/hero'
import { Projects } from './_components/projects'
import { Team } from './_components/team'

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
