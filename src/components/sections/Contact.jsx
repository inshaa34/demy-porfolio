"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import GlassCard from "@/components/ui/GlassCard";
import { Mail, Send } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-32 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <GlassCard className="p-8 md:p-12 border-neon-teal/20 bg-gradient-to-b from-white/5 to-transparent">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                            Ready to <span className="text-neon-teal">Scale?</span>
                        </h2>
                        <p className="text-white/60 max-w-lg mx-auto">
                            I'm currently accepting new projects. Whether you need a full site build,
                            performance optimization, or technical consultation, let's talk.
                        </p>
                    </div>

                    <form className="space-y-6 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-teal/50 transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-teal/50 transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <textarea
                                rows={4}
                                placeholder="Tell me about your project..."
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-teal/50 transition-colors resize-none"
                            />
                        </div>

                        <Button variant="primary" className="w-full justify-center" icon={Send}>
                            Send Message
                        </Button>
                    </form>

                    <div className="mt-12 flex justify-center items-center gap-2 text-white/40 text-sm">
                        <Mail className="w-4 h-4" />
                        <span>hello@example.com</span>
                    </div>
                </GlassCard>
            </div>

            <footer className="absolute bottom-6 left-0 right-0 text-center text-white/20 text-xs">
                <p>© {new Date().getFullYear()} E-Commerce Eng. All rights reserved.</p>
            </footer>
        </section>
    );
};

export default Contact;
