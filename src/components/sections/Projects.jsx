"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/Button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
    {
        title: "Lumina | Headless Shopify Store",
        description: "A high-performance headless e-commerce storefront for a luxury fashion brand. Migrated from monolith to Hydrogen (Remix) architecture.",
        tags: ["Next.js", "Shopify API", "Tailwind", "Sanity CMS"],
        stats: {
            performance: "+40% Load Speed",
            conversion: "+15% CR Uplift"
        },
        image: "bg-gradient-to-br from-gray-900 to-gray-800", // Placeholder for actual image
    },
    {
        title: "Apex | B2B Wholesale Portal",
        description: "Custom B2B ordering platform with bulk pricing, tier-based discounts, and ERP integration for a manufacturing giant.",
        tags: ["React", "Node.js", "PostgreSQL", "Redis"],
        stats: {
            efficiency: "Automated Orders",
            scale: "$2M+ Monthly Volume"
        },
        image: "bg-gradient-to-bl from-deep-teal/20 to-black",
    },
    {
        title: "Nebula | 3D Product Configurator",
        description: "Real-time 3D product customization tool for a furniture retailer, allowing users to visualize textures and materials.",
        tags: ["Three.js", "React Three Fiber", "AWS Lambda"],
        stats: {
            engagement: "3x Session Duration",
            returns: "-20% Return Rate"
        },
        image: "bg-gradient-to-tr from-neon-teal/10 to-transparent",
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-32 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-neon-teal text-sm font-bold tracking-widest uppercase">Case Studies</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 text-white">
                        Selected <span className="text-neon-teal">Works</span>
                    </h2>
                </motion.div>

                <div className="grid gap-16">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <GlassCard className="p-0 overflow-hidden group border-white/5 hover:border-white/20">
                                <div className="grid lg:grid-cols-2 gap-0">
                                    {/* Image Side (Abstract Placeholder) */}
                                    <div className={`h-64 lg:h-auto ${project.image} relative overflow-hidden`}>
                                        <div className="absolute inset-0 bg-void-black/20 group-hover:bg-transparent transition-colors duration-500" />
                                        {/* Decorative grid or pattern */}
                                        <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] mix-blend-overlay" />

                                        <div className="absolute bottom-6 left-6">
                                            <div className="flex gap-2">
                                                <Button variant="secondary" className="px-4 py-2 text-xs backdrop-blur-xl">View Live</Button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                                        <h3 className="text-2xl font-bold font-display text-white mb-4 group-hover:text-neon-teal transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-white/60 mb-6 leading-relaxed">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.tags.map((tag) => (
                                                <span key={tag} className="px-3 py-1 text-xs font-medium text-neon-teal bg-neon-teal/10 rounded-full border border-neon-teal/20">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                                            {Object.entries(project.stats).map(([key, value]) => (
                                                <div key={key}>
                                                    <div className="text-xl font-bold text-white">{value}</div>
                                                    <div className="text-xs text-white/40 uppercase tracking-wide">{key}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center mt-16">
                    <Button variant="outline" className="px-12" icon={Github}>View More on GitHub</Button>
                </div>
            </div>
        </section>
    );
};

export default Projects;
