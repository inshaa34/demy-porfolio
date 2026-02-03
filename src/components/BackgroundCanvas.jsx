"use client";

import { motion } from "framer-motion";

const BackgroundCanvas = () => {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-void-black">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-deep-teal/20 via-void-black to-void-black" />

            {/* Floating Orbs */}
            <motion.div
                animate={{
                    y: [-20, 20],
                    x: [-10, 10],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                }}
                className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-neon-teal/10 blur-[100px]"
            />

            <motion.div
                animate={{
                    y: [20, -20],
                    x: [10, -10],
                    opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                    delay: 1,
                }}
                className="absolute bottom-1/3 right-1/4 h-96 w-96 rounded-full bg-deep-teal/20 blur-[120px]"
            />

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-neon-teal/5 blur-[150px]"
            />

            {/* Grid overlay for sci-fi feel */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        </div>
    );
};

export default BackgroundCanvas;
