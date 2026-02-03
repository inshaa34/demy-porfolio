"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import { ArrowRight, Github, Linkedin, Download } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-neon-teal/30 bg-neon-teal/5 text-neon-teal text-sm font-medium tracking-wide">
                        E-Commerce Engineer & Brand Builder
                    </div>

                    <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                        Building the <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                            Future of Commerce
                        </span>
                    </h1>

                    <p className="text-lg text-white/60 max-w-lg leading-relaxed">
                        I craft high-performance, scalable e-commerce experiences that merge
                        technical precision with premium aesthetics.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button variant="primary" icon={ArrowRight}>
                            View Projects
                        </Button>
                        <Button variant="secondary" icon={Download}>
                            Resume
                        </Button>
                    </div>

                    <div className="flex gap-6 pt-8">
                        <a href="#" className="text-white/40 hover:text-neon-teal transition-colors"><Github className="w-6 h-6" /></a>
                        <a href="#" className="text-white/40 hover:text-neon-teal transition-colors"><Linkedin className="w-6 h-6" /></a>
                    </div>
                </motion.div>

                {/* Right Visual / Anti-gravity Element */}
                <div className="relative h-[400px] md:h-[600px] flex items-center justify-center perspective-1000">
                    {/* Main Floating Card */}
                    <motion.div
                        animate={{
                            y: [-20, 20],
                            rotateY: [-5, 5],
                            rotateX: [5, -5],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                        }}
                        className="relative w-72 h-96 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl shadow-neon-teal/20 transform-style-3d group"
                    >
                        {/* Content inside floating card */}
                        <div className="h-full flex flex-col justify-between">
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-full bg-neon-teal/20 flex items-center justify-center">
                                    <div className="w-6 h-6 bg-neon-teal rounded-full animate-pulse" />
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 w-2/3 bg-white/20 rounded-full" />
                                    <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                                </div>
                            </div>

                            {/* Code snippet decoration */}
                            <div className="p-3 rounded-lg bg-black/40 border border-white/5 font-mono text-xs text-neon-teal/80">
                                <p>&lt;Shop /&gt;</p>
                                <p className="pl-2 text-white/40">loading...</p>
                            </div>
                        </div>

                        {/* Floating Elements around card */}
                        <motion.div
                            animate={{ y: [10, -10], x: [10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                            className="absolute -top-6 -right-6 w-16 h-16 bg-deep-teal/30 backdrop-blur-md rounded-xl border border-white/10 -z-10"
                        />
                        <motion.div
                            animate={{ y: [-15, 15], x: [-5, 5] }}
                            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", delay: 1 }}
                            className="absolute -bottom-8 -left-8 w-20 h-20 bg-neon-teal/20 backdrop-blur-md rounded-full border border-white/10 -z-10"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
