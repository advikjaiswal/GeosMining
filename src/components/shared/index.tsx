import { cn } from "@/lib/utils"

interface PageHeaderProps {
    title: string
    description?: string
    className?: string
    centered?: boolean
}

export function PageHeader({ title, description, className, centered = true }: PageHeaderProps) {
    return (
        <div className={cn("bg-muted py-16 md:py-24", className)}>
            <div className={cn("container mx-auto px-4 md:px-6", centered && "text-center")}>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-primary mb-4">
                    {title}
                </h1>
                {description && (
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {description}
                    </p>
                )}
            </div>
        </div>
    )
}

interface SectionHeadingProps {
    title: string
    subtitle?: string
    className?: string
    centered?: boolean
    light?: boolean
}

export function SectionHeading({ title, subtitle, className, centered = true, light = false }: SectionHeadingProps) {
    return (
        <div className={cn("mb-12", centered && "text-center", className)}>
            {subtitle && (
                <span className={cn("text-sm font-semibold uppercase tracking-wider", light ? "text-accent" : "text-accent")}>
                    {subtitle}
                </span>
            )}
            <h2 className={cn("text-3xl md:text-4xl font-bold tracking-tight mt-2", light ? "text-white" : "text-primary")}>
                {title}
            </h2>
            <div className={cn("h-1 w-20 bg-accent mt-4 rounded-full", centered && "mx-auto")} />
        </div>
    )
}
