import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Linkedin, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 py-12 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold tracking-tight">
                            GEOS <span className="text-accent">Mining</span>
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            A multidisciplinary team of experts delivering world-class services to the earth science and mining industries.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li>
                                <Link href="/about" className="hover:text-accent transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-accent transition-colors">
                                    Our Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="hover:text-accent transition-colors">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-accent transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold">Services</h4>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li>
                                <Link href="/services/exploration" className="hover:text-accent transition-colors">
                                    Exploration Management
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/drilling" className="hover:text-accent transition-colors">
                                    Drilling Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/resource-modeling" className="hover:text-accent transition-colors">
                                    Resource Modeling
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/water-management" className="hover:text-accent transition-colors">
                                    Water Management
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-slate-300">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-accent shrink-0" />
                                <span>HB 324/6 Sector-III, Salt Lake, Kolkata 700106</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-accent shrink-0" />
                                <span>+91-7710038468</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-accent shrink-0" />
                                <span>geosminingconsultant@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-700 text-center text-sm text-slate-400">
                    <p>&copy; {new Date().getFullYear()} GEOS Mining Consultant LLP. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
