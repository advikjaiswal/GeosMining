import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const features = [
    "3D geological resource modeling",
    "Resource and reserve estimation (UNFC, JORC, NI-43 compliance)",
    "Mine design and life-of-mine planning",
    "Production scheduling & quality control",
    "Logistics and infrastructure planning",
]

export default function ResourceModelingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Resource Modeling & Mine Planning"
                description="Turning geological data into mineable reserves."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeading
                                title="Strategic Mine Planning"
                                subtitle="Technical Services"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                Our experts utilize advanced software to create detailed 3D geological models and robust mine plans. We ensure all resource and reserve estimations meet international standards (JORC, NI-43, UNFC), providing you with bankable reports for investment and development.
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
                                <Link href="/contact">Consult Our Experts</Link>
                            </Button>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-8 h-full min-h-[400px] flex items-center justify-center">
                            {/* Placeholder for Service Image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">🧊</span>
                                <p>3D Resource Model Visualization</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
