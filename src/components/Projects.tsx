"use client";

import { ExternalLink } from "lucide-react";

// Raw SVG for Github to avoid Lucide-React export issues
const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-7a5.2 5.2 0 0 0-1.5-3.8 5.2 5.2 0 0 0 .1-3.8s-1.3-.4-4 1.5a13.9 13.9 0 0 0-7 0C4.3 1.9 3 2.3 3 2.3a5.2 5.2 0 0 0 .1 3.8A5.2 5.2 0 0 0 1.5 10c0 5.4 3 6.7 6 7.1a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const PROJECTS = [
  {
    title: "Scrollytelling Experience",
    description: "Scroll-driven interactive web experience with dynamic visual storytelling and reveal-based animations.",
    tech: ["Next.js", "Tailwind CSS", "React"],
    link: "https://fruity-juice-anj.netlify.app",
    github: "https://github.com/anjalis-glitch",
    image: "/images/scrolly.png"
  },
  {
    title: "Fashion Landing Page",
    description: "Interactive fashion landing page featuring scroll-based color reveal and editorial-style layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://fashion-web-anjali.netlify.app",
    github: "https://github.com/anjalis-glitch",
    image: "/images/color.png"
  },
  {
    title: "MedRemind App",
    description: "Medication reminder app built with React Native and Expo, helping users manage schedules with clean UI and timely alerts.",
    tech: ["React Native", "Expo"],
    link: "https://www.youtube.com/watch?v=BY4RHDlhNtk",
    github: "https://github.com/anjalis-glitch",
    image: "/images/med.jpg"
  },
  {
    title: "Coquette Pomodoro Timer",
    description: "Aesthetic productivity timer with coquette-inspired UI, soft visuals, and focused interaction flow.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://softpink-pomodorotimer-0c2a0f.netlify.app",
    github: "https://github.com/anjalis-glitch",
    image: "/images/pomo.png"
  }
];

export default function Projects() {
  return (
    <section className="text-white relative z-20 py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">

          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 drop-shadow-2xl text-center md:text-left">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Work</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl tracking-wide text-center md:text-left">
            A selection of interactive projects blending aesthetics with functionality and real-world problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className="group relative h-[450px] md:h-[550px] rounded-[2rem] bg-[#0a0a0a] overflow-hidden border border-white/10"
            >
              {/* Background Image Layer */}
              <div className="absolute inset-0 z-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-40 group-hover:scale-110 group-hover:rotate-1 group-hover:blur-[2px] transition-all duration-700 ease-out"
                />
              </div>

              {/* Subtle background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/30 to-black/60 z-0 group-hover:scale-105 transition-transform duration-700 ease-out" />

              {/* Default State: Title stays at bottom */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                <h3 className="text-3xl md:text-4xl font-bold translate-y-0 group-hover:-translate-y-4 transition-transform duration-500 ease-out">{project.title}</h3>
                <p className="text-gray-300 mt-4 opacity-100 group-hover:opacity-0 transition-opacity duration-300 line-clamp-2 text-lg font-light tracking-wide">
                  {project.description}
                </p>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/85 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out z-20 flex flex-col justify-center items-center text-center p-8 translate-y-8 group-hover:translate-y-0">
                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <p className="text-gray-300 mb-8 max-w-md font-light tracking-wide">{project.description}</p>

                <div className="flex flex-wrap justify-center gap-2 mb-10">
                  {project.tech.map((t, j) => (
                    <span key={j} className="px-5 py-2 text-xs font-mono uppercase tracking-widest text-[#ededed] bg-white/10 rounded-full border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-semibold text-gray-200 hover:text-black transition-colors bg-white/5 hover:bg-white px-8 py-4 rounded-full border border-white/10 hover:border-white"
                  >
                    <ExternalLink size={18} />
                    {project.tech.includes("React Native") ? "Watch Demo" : "View Project"}
                  </a>
                  <a href={project.github} className="flex items-center gap-3 text-sm font-semibold text-gray-200 hover:text-white transition-colors bg-black hover:bg-white/10 px-8 py-4 rounded-full border border-white/10">
                    <GithubIcon size={18} />
                    View Code
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
