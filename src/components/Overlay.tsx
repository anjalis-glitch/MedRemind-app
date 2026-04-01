"use client";

import { MotionValue, useTransform, motion } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Layer 1: 0.0 to 0.4
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.3, 0.4], [0, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.4], ["5vh", "-5vh"]);

  // Layer 2: 0.3 to 0.7
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.7], ["5vh", "-5vh"]);

  // Layer 3: 0.6 to 1.0
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 0.9, 1.0], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.6, 1.0], ["5vh", "-5vh"]);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Layer 1: Center */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-2xl mb-4">
            Anjali <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Rajput</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-300 tracking-wide">
            Creative Developer.
          </p>
        </motion.div>

        {/* Layer 2: Left Side, Mid-Upper Margin */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute top-[35%] left-6 md:left-24 text-left px-4 max-w-xl"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight drop-shadow-2xl">
            I build <span className="italic font-light">digital experiences</span> that blur the line between design and tech.
          </h2>
        </motion.div>

        {/* Layer 3: Right Side, Mid-Lower Margin */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute top-[58%] right-6 md:right-24 text-right px-4 max-w-xl"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight drop-shadow-2xl">
            Bridging the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 italic">imagination</span> and reality.
          </h2>
          <div className="w-24 h-1 bg-white/30 ml-auto rounded-full mt-6" />
        </motion.div>

      </div>
    </div>
  );
}
