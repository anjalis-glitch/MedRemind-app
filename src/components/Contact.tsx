"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-7a5.2 5.2 0 0 0-1.5-3.8 5.2 5.2 0 0 0 .1-3.8s-1.3-.4-4 1.5a13.9 13.9 0 0 0-7 0C4.3 1.9 3 2.3 3 2.3a5.2 5.2 0 0 0 .1 3.8A5.2 5.2 0 0 0 1.5 10c0 5.4 3 6.7 6 7.1a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

export default function Contact() {
  return (
    <section className="text-white py-32 px-6 md:px-12 relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 drop-shadow-2xl">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Connect</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-lg mb-12 tracking-wide">
            Currently open to new opportunities. Whether you have a question or just want to collaborate, drop a message below!
          </p>

          <div className="flex flex-col gap-6">
            <a href="mailto:anjalikumarir58@gmail.com" className="flex items-center gap-6 text-xl md:text-2xl font-light text-gray-300 hover:text-white transition-colors group w-fit">
              <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                <Mail size={24} />
              </div>
              anjalikumarir58@gmail.com
            </a>
            
            <a href="https://github.com/anjalis-glitch" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 text-xl md:text-2xl font-light text-gray-300 hover:text-white transition-colors group w-fit">
              <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                <GithubIcon size={24} />
              </div>
              anjalis-glitch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <form 
            action="https://api.web3forms.com/submit" 
            method="POST"
            className="flex flex-col gap-6 bg-white/[0.02] p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl backdrop-blur-md"
          >
            {/* This passes the email directly to Web3Forms to send to anjalikumarir58@gmail.com */}
            {/* Please replace YOUR_ACCESS_KEY with the free key obtained from Web3Forms.com */}
            <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY" />
            <input type="hidden" name="subject" value="New Submission from Anjali Rajput Portfolio" />
            <input type="hidden" name="from_name" value="Anjali Rajput Portfolio" />

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-mono text-gray-400 tracking-widest uppercase ml-2">Your Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-mono text-gray-400 tracking-widest uppercase ml-2">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required 
                className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-mono text-gray-400 tracking-widest uppercase ml-2">Message</label>
              <textarea 
                id="message" 
                name="message" 
                required 
                rows={5}
                className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors resize-none"
                placeholder="What's on your mind?"
              />
            </div>

            <button 
              type="submit" 
              className="mt-6 w-full flex items-center justify-center gap-3 bg-white text-black font-bold tracking-wide text-lg py-5 rounded-2xl hover:bg-gray-200 transition-colors"
            >
              Send Message
              <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
