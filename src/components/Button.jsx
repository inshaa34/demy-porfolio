"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const Button = ({ children, className, variant = "primary", icon: Icon, ...props }) => {
    const baseStyles = "relative px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 overflow-hidden group";

    const variants = {
        primary: "bg-neon-teal text-void-black hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]",
        secondary: "bg-white/10 text-white backdrop-blur-md border border-white/10 hover:bg-white/20 hover:border-white/20",
        outline: "border border-neon-teal text-neon-teal hover:bg-neon-teal/10",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children}
                {Icon && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            </span>
            {variant === "primary" && (
                <div className="absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            )}
        </motion.button>
    );
};

export default Button;
