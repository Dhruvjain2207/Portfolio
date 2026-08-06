"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Flame, Trophy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GithubIcon } from "./SocialIcons";

export default function GitHubSection() {
  const { githubStats, personalInfo } = PORTFOLIO_DATA;

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-4">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Open Source Activity</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            GitHub <span className="gradient-text">Contributions</span> &amp; Stats
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            A real-time snapshot of repository activity, code commits, top languages, and open source involvement.
          </p>
        </motion.div>

        {/* GitHub Quick Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="glass-card p-5 rounded-2xl border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
              <GithubIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-mono">{githubStats.totalContributionsThisYear}+</p>
              <p className="text-xs text-zinc-400 font-mono">Contributions</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-mono">{githubStats.currentStreak} Days</p>
              <p className="text-xs text-zinc-400 font-mono">Current Streak</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-mono">{githubStats.longestStreak} Days</p>
              <p className="text-xs text-zinc-400 font-mono">Longest Streak</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-mono">{githubStats.starredRepos}</p>
              <p className="text-xs text-zinc-400 font-mono">Stars Received</p>
            </div>
          </div>
        </div>

        {/* GitHub Contribution Graph Visual Mock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6 sm:p-8 rounded-3xl border-white/10 mb-12 shadow-xl overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Contribution Activity</span>
              </h3>
              <p className="text-xs text-zinc-400 font-mono">Past 12 months streak matrix</p>
            </div>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Grid representation of contribution graph */}
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[650px] space-y-1.5">
              <div className="grid grid-cols-52 gap-1">
                {Array.from({ length: 364 }).map((_, i) => {
                  const rand = (i * 7 + 13) % 10;
                  let bg = "bg-white/5";
                  if (rand > 7) bg = "bg-cyan-500";
                  else if (rand > 5) bg = "bg-cyan-600/70";
                  else if (rand > 3) bg = "bg-cyan-900/60";

                  return (
                    <div
                      key={i}
                      className={`w-2.5 h-2.5 rounded-sm ${bg} hover:ring-2 hover:ring-cyan-300 transition-all`}
                      title={`Activity level: ${rand}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pinned Repos & Languages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Pinned Projects Column */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Pinned Repositories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {githubStats.pinnedRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover p-6 rounded-2xl border-white/10 hover:border-cyan-400/40 block group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors font-mono">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <p className="text-xs text-zinc-300 mb-4 line-clamp-2 leading-relaxed">
                    {repo.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: repo.languageColor }}
                      />
                      {repo.language}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5 text-zinc-400" />
                      {repo.forks}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Top Languages Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xl font-bold text-white mb-4">Most Used Languages</h3>
            <div className="glass-card p-6 rounded-2xl border-white/10 space-y-4">
              {githubStats.topLanguages.map((lang) => (
                <div key={lang.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white font-medium flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name}
                    </span>
                    <span className="text-zinc-400">{lang.percentage}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${lang.percentage}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
