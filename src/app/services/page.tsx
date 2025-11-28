import Link from "next/link"
import { PageHeader, SectionHeading } from "@/components/shared"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Pickaxe, Droplets, Map, BarChart3, Globe, Drill } from "lucide-react"

const services = [
    {
        title: "Exploration Project Management",
        description: "Comprehensive management of exploration projects from initial concept to resource definition. We handle geological mapping, 3D modeling, and data interpretation.",
        icon: Globe,
        href: "/services/exploration",
    },
    {
        title: "Drilling Services",
        description: "State-of-the-art drilling solutions using high-capacity hydraulic diamond core rigs. We ensure safety, QA/QC compliance, and efficient site management.",
        icon: Drill,
        href: "/services/drilling",
    },
    {
        title: "Resource Modeling & Mine Planning",
        description: "Advanced 3D geological modeling and resource estimation. We provide mine design, life-of-mine planning, and production scheduling.",
        icon: Map,
        href: "/services/resource-modeling",
    },
    {
        title: "Integrated Water Management",
        description: "Sustainable water solutions including hydrogeological exploration, aquifer mapping, dewatering, and rainwater harvesting design.",
        icon: Droplets,
        href: "/services/water-management",
    },
    {
        title: "Remote Sensing & GIS",
        description: "Cutting-edge geospatial analysis, thematic mapping, and digital data processing for geological and environmental applications.",
        icon: Map,
        href: "/services/remote-sensing",
    },
    {
        title: "Mineral Analytics & Due Diligence",
        description: "Strategic market analysis, risk assessment, and technical due diligence to support investment decisions and asset valuation.",
        icon: BarChart3,
        href: "/services/mineral-analytics",
    },
]

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Our Services"
                description="End-to-end solutions for the mining and exploration industry."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="h-12 w-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4">
                                        <service.icon className="h-6 w-6 text-accent" />
                                    </div>
                                    <CardTitle className="text-xl">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <CardDescription className="text-base">
                                        {service.description}
                                    </CardDescription>
                                </CardContent>
                                <CardFooter>
                                    <Button asChild className="w-full">
                                        <Link href={service.href}>
                                            View Details <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
