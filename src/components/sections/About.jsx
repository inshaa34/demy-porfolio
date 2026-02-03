"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Code, Rocket, Globe } from "lucide-react";

const stats = [
    { label: "Years Experience", value: "5+", icon: Code },
    { label: "Projects Delivered", value: "30+", icon: Rocket },
    { label: "Clients Worldwide", value: "12", icon: Globe },
];

const About = () => {
    return (
        <section id="about" className="py-32 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        {/* Text Content */}
                        <div className="flex-1 space-y-6">
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                                More Than Just <br />
                                <span className="text-neon-teal">Code.</span>
                            </h2>
                            <div className="space-y-4 text-white/70 leading-relaxed">
                                <p>
                                    I don't just write software; I engineer revenue-generating ecosystems.
                                    Specializing in high-scale e-commerce architectures, I bridge the gap between
                                    complex backend logic and seamless frontend experiences.
                                </p>
                                <p>
                                    My philosophy is simple: <strong className="text-white">Performance is a feature.</strong> Whether it's
                                    shaving milliseconds off a checkout flow or architecting a headless CMS,
                                    every decision is made with business growth in mind.
                                </p>
                            </div>
                        </div>

                        {/* Stats / Visual */}
                        <div className="flex-1 w-full">
                            <GlassCard className="p-8 space-y-8">
                                <div className="grid grid-cols-1 gap-6">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="flex items-center gap-4 group">
                                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-neon-teal/20 transition-colors">
                                                <stat.icon className="w-6 h-6 text-neon-teal group-hover:scale-110 transition-transform" />
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold font-display text-white">{stat.value}</div>
                                                <div className="text-sm text-white/50">{stat.label}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-xs text-white/40 italic">
                                        "Clean code, scalable systems, and pixel-perfect design."
                                    </p>
                                </div>
                            </GlassCard>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
