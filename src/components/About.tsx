"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Cpu,
  Box,
  Zap,
  Cloud,
  GitBranch,
  Sparkles,
  Network,
  Database,
  Search,
  Brain,
  User,
  Heart,
  Target,
  Lightbulb,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

// Icon mapping helper
const iconMap: Record<string, React.ElementType> = {
  Code2,
  Layers,
  Cpu,
  Box,
  Zap,
  Cloud,
  GitBranch,
  Sparkles,
  Network,
  Database,
  Search,
  Brain,
};

export default function About() {
  const { personalInfo, interests } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-purple-500/30 text-purple-400 text-xs font-mono tracking-widest uppercase mb-4">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Passionate About Crafting <span className="gradient-text">Scalable &amp; Intelligent</span> Systems
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Get to know my technical philosophy, core motivations, and areas of engineering focus.
          </p>
        </motion.div>

        {/* Narrative Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-400 w-fit mb-6 group-hover:scale-110 transition-transform">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Core Passion</h3>
            <p className="text-zinc-300 leading-relaxed text-sm">
              I enjoy building full-stack web applications, learning modern technologies, solving real-world problems, and continuously improving my engineering skills.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="p-3.5 rounded-2xl bg-purple-500/10 text-purple-400 w-fit mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Academic Excellence</h3>
            <p className="text-zinc-300 leading-relaxed text-sm">
              As a Computer Science Engineering student, I combine theoretical foundations in algorithms and system architecture with hands-on full-stack development.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="p-3.5 rounded-2xl bg-pink-500/10 text-pink-400 w-fit mb-6 group-hover:scale-110 transition-transform">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Future Vision</h3>
            <p className="text-zinc-300 leading-relaxed text-sm">
              Aspiring to architect intelligent Generative AI agents and cloud-native applications that simplify human workflows and deliver high business impact.
            </p>
          </motion.div>
        </div>

        {/* Interests & Technical Domains Grid */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-white mb-8 text-center sm:text-left flex items-center justify-center sm:justify-start gap-3">
            <span className="gradient-text-cyan-purple">Core Technical Interests</span>
            <div className="h-px bg-white/10 flex-1 hidden sm:block ml-4" />
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {interests.map((interest, index) => {
              const IconComponent = iconMap[interest.icon] || Code2;
              return (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="glass-card glass-card-hover p-6 rounded-2xl border-white/5 hover:border-cyan-500/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/15 to-purple-500/15 text-cyan-400 border border-white/5">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-white/5 text-zinc-400">
                        {interest.category}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1.5">{interest.title}</h4>
                    <p className="text-xs text-zinc-400 leading-normal">{interest.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
