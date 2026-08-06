"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Server, Database, Wrench, GraduationCap, CheckCircle } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const categoryIcons: Record<string, React.ElementType> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
  Learning: GraduationCap,
};

export default function Skills() {
  const { skillCategories } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    activeCategory === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-4">
            <Code2 className="w-3.5 h-3.5" />
            <span>Tech Stack &amp; Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            A comprehensive overview of my technical abilities, development tools, and active learning areas.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 relative ${
                  isSelected
                    ? "text-white bg-gradient-to-r from-cyan-500 to-purple-600 shadow-lg shadow-cyan-500/25 scale-105"
                    : "text-zinc-400 hover:text-white glass-card hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="space-y-12">
          {filteredCategories.map((group, groupIdx) => {
            const IconComp = categoryIcons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
                className="glass-card p-6 sm:p-8 rounded-3xl border-white/10"
              >
                {/* Category Title Header */}
                <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 text-cyan-400">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{group.category}</h3>
                    <p className="text-xs text-zinc-400 font-mono">{group.description}</p>
                  </div>
                </div>

                {/* Skill Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {group.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.08, y: -4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="glass-card p-4 rounded-2xl border-white/5 hover:border-cyan-400/40 flex flex-col items-center justify-center text-center group cursor-pointer shadow-md hover:shadow-cyan-500/20"
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mb-2.5 group-hover:scale-125 transition-transform shadow-[0_0_8px_#38bdf8]" />
                      <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 mt-1 px-2 py-0.5 rounded-full bg-white/5">
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
