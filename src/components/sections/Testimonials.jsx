"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "The attention to detail and technical expertise is unmatched. Our conversion rates doubled within a month of the new site launch.",
        author: "Sarah Jenkins",
        role: "CEO, LuxLife Apparel"
    },
    {
        quote: "Not just a developer, but a strategic partner. Helped us navigate complex technical decisions with ease. Highly recommended.",
        author: "Michael Chen",
        role: "Founder, TechFlow"
    },
    {
        quote: "The animations are smooth, the code is clean, and the site performance is perfect. exceeded all our expectations.",
        author: "Elena Rodriguez",
        role: "CTO, FutureHome"
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-display font-bold text-white">Trusted by <span className="text-neon-teal">Founders</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full flex flex-col justify-between hover:border-neon-teal/30">
                                <Quote className="w-8 h-8 text-neon-teal/20 mb-6" />
                                <p className="text-white/80 italic mb-6 leading-relaxed">"{item.quote}"</p>

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-teal to-deep-teal" />
                                    <div>
                                        <div className="font-bold text-white text-sm">{item.author}</div>
                                        <div className="text-xs text-white/40">{item.role}</div>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
