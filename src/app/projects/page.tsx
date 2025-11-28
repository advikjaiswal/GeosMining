import { PageHeader, SectionHeading } from "@/components/shared"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"

const projects = [
    {
        category: "Coal Exploration",
        locations: ["Auranga", "South Karanpura", "Raniganj", "Jharia", "Korba"],
        description: "Extensive exploration and resource estimation for major coal fields in India.",
    },
    {
        category: "Iron Ore Exploration",
        locations: ["Barbil", "Joda"],
        description: "Detailed geological mapping and drilling supervision in the iron ore rich belts of Odisha.",
    },
    {
        category: "Groundwater Exploration",
        locations: ["Andaman", "West Bengal", "Jharkhand"],
        description: "Hydrogeological surveys and aquifer mapping for sustainable water resource development.",
    },
    {
        category: "Watershed Management",
        locations: ["Eastern India", "Southern India"],
        description: "Integrated watershed planning and water auditing for industrial and agricultural applications.",
    },
    {
        category: "International Projects",
        locations: ["Australia", "Indonesia"],
        description: "Consultancy services for mineral resource development and technical due diligence abroad.",
    },
]

export default function ProjectsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Our Projects"
                description="A track record of excellence across commodities and continents."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <Card key={index} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-2xl text-primary">{project.category}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground mb-6">
                                        {project.description}
                                    </p>
                                    <div className="space-y-2">
                                        <h4 className="font-semibold text-sm uppercase tracking-wider text-accent">Key Locations</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {project.locations.map((location) => (
                                                <span key={location} className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-800">
                                                    <MapPin className="mr-1 h-3 w-3 text-slate-500" />
                                                    {location}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
