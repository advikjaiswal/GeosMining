import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const features = [
    "Commodity production & consumption analysis",
    "Demand-supply-price forecasting",
    "Market entry strategy & asset valuation",
    "Risk assessment and technical inspection",
]

export default function MineralAnalyticsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Mineral Analytics & Due Diligence"
                description="Data-driven insights for strategic investment and risk mitigation."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionHeading
                                title="Strategic Business Intelligence"
                                subtitle="Analytics"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                In a volatile market, data is key. We provide in-depth mineral analytics, including supply-demand forecasting and asset valuation. Our technical due diligence and risk assessment services empower clients to make confident, informed investment decisions.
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
                                <Link href="/contact">Contact Our Analysts</Link>
                            </Button>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-8 h-full min-h-[400px] flex items-center justify-center">
                            {/* Placeholder for Service Image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">📊</span>
                                <p>Market Analysis Dashboard</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
