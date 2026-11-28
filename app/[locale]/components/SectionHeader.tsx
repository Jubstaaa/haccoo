interface SectionHeaderProps {
    subtitle: string
    title: string
}

export function SectionHeader({ subtitle, title }: SectionHeaderProps) {
    return (
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
            </p>
        </div>
    )
}
