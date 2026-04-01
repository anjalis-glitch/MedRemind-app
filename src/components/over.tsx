"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();

    // Section 1: 0% - 20%
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Section 2: 30% - 50%
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const x2 = useTransform(scrollYProgress, [0.25, 0.45], [-50, 0]);

    // Section 3: 60% - 80%
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
    const x3 = useTransform(scrollYProgress, [0.55, 0.75], [50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl mb-4">
                    Anjali <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Rajput</span>
                </h1>
                <p className="text-xl md:text-3xl font-light text-gray-300 tracking-wide">
                    Creative Developer.
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, x: x2 }}
                className="absolute top-[20%] left-6 md:left-24 text-left px-4 max-w-xl"
            >
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight drop-shadow-2xl">
                    I build <span className="italic font-light">digital experiences</span> that blur the line between design and tech.
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, x: x3 }}
                className="absolute top-[40%] right-6 md:right-24 text-right px-4 max-w-xl"
            >
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight drop-shadow-2xl">
                    Bridging the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 italic">imagination</span> and reality.
                </h2>
                <div className="w-24 h-1 bg-white/30 ml-auto rounded-full mt-6" />
            </motion.div>
        </div>
    );
}
