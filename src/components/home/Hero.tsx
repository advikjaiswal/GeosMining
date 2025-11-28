"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
    return (
        <section className="relative bg-primary text-primary-foreground py-24 md:py-32 overflow-hidden">
            {/* Abstract Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-500 via-primary to-primary" />
                <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-accent/20 blur-3xl rounded-full" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                            Advanced Solutions for the <span className="text-accent">Mining Industry</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
                            GEOS Mining Consultants LLP delivers world-class expertise in exploration, resource modeling, and mine planning. We combine 30+ years of experience with cutting-edge technology.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Button asChild size="lg" className="text-lg px-8">
                            <Link href="/services">
                                Our Services <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white">
                            <Link href="/contact">Contact Us</Link>
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
