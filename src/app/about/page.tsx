import { PageHeader, SectionHeading } from "@/components/shared"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const team = [
    {
        name: "Debasish Saha",
        role: "Managing Director & Consulting Geologist",
        experience: "30+ years experience",
    },
    {
        name: "Rohit Jaiswal",
        role: "Senior Geologist & Business Developer",
    },
    {
        name: "Samudra Mitra",
        role: "Consulting Geophysicist",
    },
    {
        name: "Ranjan Bhattacharyya",
        role: "Expert Geologist (Coal & Lignite)",
    },
    {
        name: "Lokesh Roy",
        role: "Mining Consultant & Business Analyst",
    },
    {
        name: "Rajnarayan Biswas",
        role: "Principal Mining Engineer",
    },
    {
        name: "Alok Sood",
        role: "Consultant Geologist",
    },
]

const values = [
    "Innovation",
    "Strategic Solutions",
    "Technology",
    "Sustainability",
    "Accountability",
    "Ethical Service",
    "Diversity",
    "Teamwork",
    "Safety",
]

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="About Us"
                description="A multidisciplinary team of experts dedicated to excellence in earth science and mining."
            />

            {/* Overview */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                            GEOS Mining Consultants LLP brings together a diverse group of geologists, mining engineers, hydrogeologists, geophysicists, and business analysts. With over three decades of national and international experience, we provide comprehensive solutions across coal, lignite, iron ore, base metals, groundwater, and mineral resource development.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission, Vision, Values */}
            <section className="py-20 bg-muted/50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="bg-background border-none shadow-md">
                            <CardHeader>
                                <CardTitle className="text-accent">Vision</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                    Deliver world-class services to the earth science and mining industries through excellence and integrity.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="bg-background border-none shadow-md">
                            <CardHeader>
                                <CardTitle className="text-accent">Mission</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                    Add value through advanced science, data-driven insights, and practical mining expertise to ensure sustainable development.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="bg-background border-none shadow-md">
                            <CardHeader>
                                <CardTitle className="text-accent">Values</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-2">
                                    {values.map((value) => (
                                        <div key={value} className="flex items-center text-sm text-muted-foreground">
                                            <CheckCircle2 className="h-4 w-4 text-accent mr-2 shrink-0" />
                                            {value}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <SectionHeading title="Our Leadership Team" subtitle="Experts" centered />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                        {team.map((member, index) => (
                            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="h-24 w-24 rounded-full bg-slate-200 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-slate-400">
                                        {member.name.charAt(0)}
                                    </div>
                                    <CardTitle>{member.name}</CardTitle>
                                    <CardDescription className="font-medium text-accent">{member.role}</CardDescription>
                                </CardHeader>
                                {member.experience && (
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">{member.experience}</p>
                                    </CardContent>
                                )}
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
