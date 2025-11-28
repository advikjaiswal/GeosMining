"use client"

import { PageHeader, SectionHeading } from "@/components/shared"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Contact Us"
                description="Get in touch with our expert team for your mining and exploration needs."
            />

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <SectionHeading
                                title="Get In Touch"
                                subtitle="Contact Info"
                                centered={false}
                            />
                            <p className="text-lg text-muted-foreground mb-8">
                                Whether you have a question about our services, need a consultation, or want to discuss a potential project, we are here to help.
                            </p>

                            <div className="space-y-6">
                                <Card className="border-none shadow-md">
                                    <CardContent className="flex items-start p-6">
                                        <MapPin className="h-6 w-6 text-accent mr-4 shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-lg mb-1">Our Office</h3>
                                            <p className="text-muted-foreground">
                                                HB 324/6 Sector-III, Salt Lake,<br />
                                                Kolkata 700106, India
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-none shadow-md">
                                    <CardContent className="flex items-start p-6">
                                        <Phone className="h-6 w-6 text-accent mr-4 shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-lg mb-1">Phone</h3>
                                            <p className="text-muted-foreground">
                                                +91-7710038468
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-none shadow-md">
                                    <CardContent className="flex items-start p-6">
                                        <Mail className="h-6 w-6 text-accent mr-4 shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold text-lg mb-1">Email</h3>
                                            <p className="text-muted-foreground">
                                                geosminingconsultant@gmail.com
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-slate-50 p-8 rounded-lg shadow-sm">
                            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First name</Label>
                                        <Input id="first-name" placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last-name">Last name</Label>
                                        <Input id="last-name" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="subject">Subject</Label>
                                    <Input id="subject" placeholder="Project Inquiry" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea
                                        id="message"
                                        placeholder="Tell us about your project..."
                                        className="min-h-[150px]"
                                    />
                                </div>
                                <Button type="submit" className="w-full size-lg">
                                    Send Message
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
