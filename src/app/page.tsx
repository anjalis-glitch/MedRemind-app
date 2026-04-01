"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import TypographyDivider from "@/components/TypographyDivider";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Stretching the sequence detection out until the container completely leaves the top of the viewport
    offset: ["start start", "end start"]
  });

  return (
    <main className="relative bg-black w-full text-white selection:bg-white/30 selection:text-white">
      {/* 1200vh Scrolling Region slowed down for better "screen time" per layer */}
      <div ref={containerRef} className="relative h-[1200vh]" style={{ position: "relative" }}>
        <ScrollyCanvas scrollYProgress={scrollYProgress} />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>

      <div className="relative bg-gradient-to-b from-black via-zinc-950 to-black z-10 w-full overflow-hidden">
        {/* Ambient subtle glowing orbs */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/[0.04] rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-[20%] left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-purple-900/[0.03] rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <TypographyDivider words={["FRONTEND", "DEVELOPER", "CREATIVE", "ENGINEER"]} />
        <Skills />
        
        <TypographyDivider words={["INNOVATE", "DESIGN", "DEVELOP", "DEPLOY"]} direction={1} />
        <Projects />
        
        <Contact />
      </div>
    </main>
  );
}
