import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const features = [
    "Global multi-commodity exploration expertise",
    "Geological mapping & 3D resource modeling",
    "Remote sensing, geochemical & geophysical data interpretation",
    "Exploration design-execution & drilling supervision",
    "Mine planning, technical due diligence & auction support",
]

export default function ExplorationPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Exploration Project Management"
                description="Comprehensive management from concept to discovery."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeading
                                title="Unlock Potential"
                                subtitle="Exploration Services"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                Our team provides end-to-end exploration project management, ensuring that every phase of the exploration cycle is executed with precision and scientific rigor. We leverage advanced technologies and deep geological expertise to maximize the value of your mineral assets.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircle2 className="h-6 w-6 text-accent mr-3 shrink-0" />
                                        <span className="text-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button asChild size="lg">
                                <Link href="/contact">Discuss Your Project</Link>
                            </Button>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-8 h-full min-h-[400px] flex items-center justify-center">
                            {/* Placeholder for Service Image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">🌍</span>
                                <p>Exploration Mapping Visualization</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
