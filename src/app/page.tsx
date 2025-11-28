import Link from "next/link"
import { Hero } from "@/components/home/Hero"
import { SectionHeading } from "@/components/shared"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Pickaxe, Droplets, Map, BarChart3, Globe, Drill } from "lucide-react"

const services = [
  {
    title: "Exploration Project Management",
    description: "Global multi-commodity exploration expertise, from geological mapping to 3D resource modeling.",
    icon: Globe,
    href: "/services/exploration",
  },
  {
    title: "Drilling Services",
    description: "High-capacity hydraulic diamond core drill rigs and turnkey drill-site exploration management.",
    icon: Drill,
    href: "/services/drilling",
  },
  {
    title: "Resource Modeling",
    description: "3D geological resource modeling and reserve estimation compliant with UNFC, JORC, and NI-43 standards.",
    icon: Map,
    href: "/services/resource-modeling",
  },
  {
    title: "Water Management",
    description: "Integrated hydrogeological exploration, aquifer mapping, and mine water management solutions.",
    icon: Droplets,
    href: "/services/water-management",
  },
  {
    title: "Remote Sensing & GIS",
    description: "Digital data processing, thematic mapping, and land-use analysis for geological applications.",
    icon: Map,
    href: "/services/remote-sensing",
  },
  {
    title: "Mineral Analytics",
    description: "Commodity production analysis, demand-supply forecasting, and technical due diligence.",
    icon: BarChart3,
    href: "/services/mineral-analytics",
  },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title="Our Expertise"
            subtitle="Comprehensive Mining Solutions"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button variant="link" asChild className="p-0 h-auto text-accent hover:text-accent/80">
                    <Link href={service.href}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title="About GEOS Mining"
                subtitle="Who We Are"
                centered={false}
              />
              <p className="text-lg text-muted-foreground mb-6">
                GEOS Mining Consultants LLP is a multidisciplinary team of geologists, mining engineers, hydrogeologists, geophysicists, and business analysts with more than 30 years of national and international experience.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                We specialize in coal, lignite, iron ore, base metals, groundwater, and mineral resource development, delivering strategic solutions driven by innovation and sustainability.
              </p>
              <Button asChild variant="outline">
                <Link href="/about">Read Our Story</Link>
              </Button>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden bg-slate-200">
              {/* Placeholder for About Image - Using a gradient for now */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <Pickaxe className="h-24 w-24 text-slate-500 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Contact our team of experts today to discuss your exploration and mining needs.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
