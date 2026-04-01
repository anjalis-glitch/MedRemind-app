"use client";

import { motion, Variants } from "framer-motion";

const skills = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", 
  "React", "Next.js", "Tailwind CSS", "Framer Motion",
  "Three.js", "Redux", "GraphQL", "Git",
  "Node.js", "Responsive Design"
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section className="text-white py-32 px-6 md:px-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 drop-shadow-2xl">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Arsenal</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mx-auto tracking-wide">
            The frontend technologies and tools I use to bridge the gap between design and engineering.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="px-8 py-4 rounded-full bg-white/[0.03] border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] transition-all duration-300 backdrop-blur-md cursor-default shadow-xl"
            >
              <span className="text-lg md:text-xl font-medium tracking-wide text-gray-200">
                {skill}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
