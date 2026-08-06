"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Code,
  Globe,
  FileCode,
  Atom,
  Server,
  Zap,
  Rocket,
  Milestone,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Code,
  Globe,
  FileCode,
  Atom,
  Server,
  Zap,
  Rocket,
};

export default function Experience() {
  const { timeline } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-4">
            <Milestone className="w-3.5 h-3.5" />
            <span>Learning Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            My Coding <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            A chronological timeline tracing my progression from first lines of code to advanced full-stack &amp; GenAI engineering.
          </p>
        </motion.div>

        {/* Timeline Line & Node Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 -translate-x-1/2 shadow-[0_0_10px_#38bdf8]" />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const IconComp = iconMap[item.icon] || Code;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                    <div className="glass-card glass-card-hover p-6 rounded-3xl border-white/10 hover:border-cyan-400/40 relative">
                      <span className="text-xs font-mono text-cyan-400 font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 inline-block mb-2">
                        {item.period}
                      </span>
                      <h3 className="text-xl font-extrabold text-white">{item.title}</h3>
                      <h4 className="text-xs font-mono text-purple-300 mb-3">{item.subtitle}</h4>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-3">
                        {item.description}
                      </p>

                      {/* Tech badges for ongoing learning */}
                      {item.technologies && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/10">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Central Node Circle Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-900 border-2 border-cyan-400 text-cyan-400 flex items-center justify-center shadow-[0_0_15px_#38bdf8] z-10">
                    <IconComp className="w-5 h-5" />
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
