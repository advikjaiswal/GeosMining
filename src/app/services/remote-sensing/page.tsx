import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const features = [
    "Digital data processing and geo-database management",
    "Thematic mapping and geophysical data interpretation",
    "Land-use, drainage and watershed analysis",
    "Geological, hydrogeological and geotechnical applications",
]

export default function RemoteSensingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Remote Sensing & GIS"
                description="Advanced geospatial analysis for informed decision making."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeading
                                title="Geospatial Intelligence"
                                subtitle="Technology"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                We harness the power of Remote Sensing and GIS to provide accurate thematic mapping and data interpretation. Our services support geological exploration, environmental monitoring, and land-use planning, delivering actionable insights through digital data processing.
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
                                <Link href="/contact">Learn More</Link>
                            </Button>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-8 h-full min-h-[400px] flex items-center justify-center">
                            {/* Placeholder for Service Image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">🛰️</span>
                                <p>Satellite Imagery Analysis</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
