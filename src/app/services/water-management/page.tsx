import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const features = [
    "Hydrogeological exploration, aquifer mapping, pump testing",
    "Dewatering and mine water management",
    "Rainwater harvesting system design",
    "Watershed planning, water auditing & budgeting for industries",
    "Remote sensing, GIS, geophysics & numerical modelling",
]

export default function WaterManagementPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Integrated Water Management"
                description="Sustainable solutions for groundwater and mine water challenges."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeading
                                title="Sustainable Water Solutions"
                                subtitle="Hydrogeology"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                Water is a critical resource and a significant challenge in mining. We offer comprehensive hydrogeological services, from aquifer mapping to complex dewatering systems and sustainable rainwater harvesting designs, ensuring regulatory compliance and operational efficiency.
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
                                <Link href="/contact">Get a Consultation</Link>
                            </Button>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-8 h-full min-h-[400px] flex items-center justify-center">
                            {/* Placeholder for Service Image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">💧</span>
                                <p>Hydrogeological Map</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
