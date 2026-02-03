"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Briefcase } from "lucide-react";

const experience = [
    {
        role: "Freelance E-Commerce Engineer",
        company: "Self-Employed",
        period: "2023 - Present",
        description: "Partnering with D2C brands to build high-converting headless stores. Specializing in Shopify Plus migrations and custom checkout experiences.",
        tech: ["Shopify Oxygen", "React", "Node.js"]
    },
    {
        role: "Senior Frontend Engineer",
        company: "Digital Commerce Agency",
        period: "2021 - 2023",
        description: "Led a team of 5 developers in delivering enterprise-grade e-commerce solutions for Fortune 500 clients. Optimized performance metrics across 12+ live sites.",
        tech: ["Next.js", "Vercel", "Contentful"]
    },
    {
        role: "Full Stack Developer",
        company: "Tech Start-up",
        period: "2019 - 2021",
        description: "Architected the MVP for a B2B SaaS platform. Implemented real-time inventory management syncing with multiple sales channels.",
        tech: ["MERN Stack", "Socket.io", "AWS"]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-32 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <span className="text-neon-teal text-sm font-bold tracking-widest uppercase">Career Path</span>
                    <h2 className="text-4xl text-white font-display font-bold mt-4">Professional <span className="text-neon-teal">Journey</span></h2>
                </motion.div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:w-0.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                    {experience.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                        >
                            {/* Icon on timeline */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-void-black shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-neon-teal transition-colors">
                                <Briefcase className="w-4 h-4 text-neon-teal" />
                            </div>

                            {/* Card */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4">
                                <GlassCard className="p-6 relative hover:bg-white/10 transition-colors border-white/5">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-lg text-white group-hover:text-neon-teal transition-colors">{item.role}</h3>
                                        <span className="text-xs text-white/40 font-mono border border-white/10 px-2 py-1 rounded">{item.period}</span>
                                    </div>
                                    <div className="text-sm text-white/60 mb-4">{item.company}</div>
                                    <p className="text-sm text-white/70 leading-relaxed mb-4">
                                        {item.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {item.tech.map(t => (
                                            <span key={t} className="text-xs text-neon-teal/80">#{t}</span>
                                        ))}
                                    </div>
                                </GlassCard>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
