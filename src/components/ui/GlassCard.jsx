"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const GlassCard = ({ children, className, hoverEffect = true, ...props }) => {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -5, boxShadow: "0 10px 30px -10px rgba(0, 240, 255, 0.2)" } : {}}
            className={cn(
                "relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md",
                "shadow-lg shadow-black/20 ring-1 ring-white/5",
                "transition-colors duration-300 hover:border-neon-teal/30 hover:bg-white/10",
                className
            )}
            {...props}
        >
            {/* Shine effect */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {children}
        </motion.div>
    );
};

export default GlassCard;
