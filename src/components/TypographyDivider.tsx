"use client";

import { motion } from "framer-motion";

export default function TypographyDivider({ 
  words = ["IDEATE", "BUILD", "LAUNCH"], 
  direction = -1 
}: { 
  words?: string[], 
  direction?: number 
}) {
  // Duplicate arrays to create a seamless infinite marquee effect
  const duplicatedWords = [...words, ...words, ...words, ...words, ...words, ...words];

  return (
    <section className="py-16 md:py-24 overflow-hidden relative z-20 flex flex-col justify-center">
      <motion.div
        animate={{ x: direction === -1 ? [0, -2500] : [-2500, 0] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30,
        }}
        className="whitespace-nowrap flex w-fit select-none"
      >
        <h2 className="text-[12vw] md:text-[7vw] font-black uppercase tracking-tighter flex items-center">
          {duplicatedWords.map((word, i) => (
            <span key={i} className="flex items-center">
              <span 
                className="mx-6 md:mx-12" 
                style={{ 
                  color: i % 2 === 0 ? "transparent" : "white",
                  WebkitTextStroke: i % 2 === 0 ? "2px rgba(255,255,255,0.2)" : "0px",
                }}
              >
                {word}
              </span>
              <span className="text-white/10 text-4xl md:text-5xl mx-2 md:mx-4">•</span>
            </span>
          ))}
        </h2>
      </motion.div>
    </section>
  );
}
