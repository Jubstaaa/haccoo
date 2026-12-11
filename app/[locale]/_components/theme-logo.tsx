import Image from 'next/image'

export function ThemeLogo() {
    return (
        <>
            <Image
                alt="HACCOO"
                className="h-5 w-auto dark:hidden"
                height={20}
                src="/logo_light.webp"
                width={120}
            />
            <Image
                alt="HACCOO"
                className="hidden h-5 w-auto dark:block"
                height={20}
                src="/logo_dark.webp"
                width={120}
            />
        </>
    )
}
