"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Database, Layout, Server, ShoppingCart, Smartphone, Zap } from "lucide-react";

const skills = [
    {
        category: "Frontend & UI",
        icon: Layout,
        items: ["Next.js 14", "React", "Tailwind CSS", "Framer Motion", "TypeScript"],
        color: "neon-teal"
    },
    {
        category: "Backend & Data",
        icon: Server,
        items: ["Node.js", "MongoDB", "PostgreSQL", "Redis", "GraphQL"],
        color: "deep-teal"
    },
    {
        category: "E-Commerce",
        icon: ShoppingCart,
        items: ["Shopify Headless", "Stripe Connect", "Payment Gateways", "Inventory Systems"],
        color: "white"
    },
    {
        category: "DevOps & Core",
        icon: Zap,
        items: ["Docker", "AWS", "CI/CD", "Web Vitals Optimization"],
        color: "neon-teal"
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-32 relative bg-void-black/50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-neon-teal text-sm font-bold tracking-widest uppercase">Technical Arsenal</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mt-4">
                        Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-teal to-white">Scale</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full flex flex-col hover:border-neon-teal/50 transition-colors group">
                                <div className="mb-6 w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-teal/20 transition-colors">
                                    <skill.icon className="w-7 h-7 text-white group-hover:text-neon-teal transition-colors" />
                                </div>

                                <h3 className="text-xl font-bold mb-4">{skill.category}</h3>

                                <ul className="space-y-2 mt-auto">
                                    {skill.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2 text-white/60 text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-neon-teal/50" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-gradient-to-l from-deep-teal/10 to-transparent blur-[100px] pointer-events-none" />
        </section>
    );
};

export default Skills;
