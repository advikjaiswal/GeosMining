import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const features = [
    "High-capacity hydraulic diamond core drill rigs",
    "Turnkey drill-site exploration and management",
    "Experienced SOP-based drilling teams",
    "Health, safety and QA/QC compliance",
    "Drill-site database and reporting",
]

export default function DrillingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Drilling Services"
                description="Precision drilling solutions for reliable subsurface data."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeading
                                title="Advanced Drilling Operations"
                                subtitle="Field Services"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                We offer turnkey drilling services utilizing high-capacity hydraulic diamond core rigs. Our experienced teams adhere to strict Standard Operating Procedures (SOPs) to ensure safety, efficiency, and the highest quality of core recovery for accurate analysis.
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
                                <Link href="/contact">Request a Quote</Link>
                            </Button>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-8 h-full min-h-[400px] flex items-center justify-center">
                            {/* Placeholder for Service Image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">🔩</span>
                                <p>Drilling Rig Operation</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
