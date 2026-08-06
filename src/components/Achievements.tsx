"use client";

import { motion } from "framer-motion";
import { FolderCheck, GitBranch, Cpu, Clock, Trophy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const iconMap: Record<string, React.ElementType> = {
  FolderCheck,
  GitRepo: GitBranch,
  Cpu,
  Clock,
};

export default function Achievements() {
  const { achievements } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-purple-500/30 text-purple-400 text-xs font-mono tracking-widest uppercase mb-4">
            <Trophy className="w-3.5 h-3.5" />
            <span>Key Metrics</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Achievements &amp; <span className="gradient-text">Statistics</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            A quantitative look at my commitment to software craftsmanship and active building.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, index) => {
            const IconComp = iconMap[item.icon] || Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover p-8 rounded-3xl border-white/10 hover:border-cyan-400/40 text-center flex flex-col items-center justify-between group shadow-xl"
              >
                <div className="p-4 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                  <IconComp className="w-7 h-7" />
                </div>

                <div className="mb-4">
                  <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-mono mb-1">
                    <span className="gradient-text">{item.numericValue}</span>
                    <span className="text-cyan-400">{item.suffix}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.label}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
