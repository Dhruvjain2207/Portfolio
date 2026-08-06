"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Mail,
  ArrowRight,
  Download,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import TypingEffect from "./TypingEffect";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, TwitterXIcon, InstagramIcon } from "./SocialIcons";

export default function Hero() {
  const { personalInfo, roles } = PORTFOLIO_DATA;

  const socialLinks = [
    { name: "GitHub", href: personalInfo.githubUrl, icon: GithubIcon, color: "hover:text-white hover:border-zinc-500" },
    { name: "LinkedIn", href: personalInfo.linkedinUrl, icon: LinkedinIcon, color: "hover:text-sky-400 hover:border-sky-400/50" },
    { name: "Twitter", href: personalInfo.twitterUrl, icon: TwitterXIcon, color: "hover:text-cyan-400 hover:border-cyan-400/50" },
    { name: "Instagram", href: personalInfo.instagramUrl, icon: InstagramIcon, color: "hover:text-pink-400 hover:border-pink-400/50" },
    { name: "Email", href: `mailto:${personalInfo.email}`, icon: Mail, color: "hover:text-purple-400 hover:border-purple-400/50" },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Ambient background glow spheres */}
      <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          >
            {/* Greeting Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-cyan-500/30 text-cyan-400 text-sm font-medium w-fit mx-auto lg:mx-0 mb-6 shadow-lg shadow-cyan-500/10">
              <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: "6s" }} />
              <span>Hello, I&apos;m</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4">
              <span className="block">{personalInfo.name}</span>
            </h1>

            {/* Roles Animated Typing Line */}
            <div className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 h-12 flex items-center justify-center lg:justify-start">
              <TypingEffect roles={roles} />
            </div>

            {/* Bio summary */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed font-normal">
              {personalInfo.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-zinc-200 glass-card border-white/10 hover:border-cyan-400/50 hover:text-cyan-400 hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Animated Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono mr-2 hidden sm:inline">
                Connect:
              </span>
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    className={`p-3 rounded-xl glass-card text-zinc-400 transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${social.color}`}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column Image & Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Outer Neon Aura Rings */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 opacity-40 blur-xl animate-pulse-glow" />
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-400 to-purple-600 opacity-70 p-1" />

              {/* Main Avatar Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden glass-card border border-white/20 shadow-2xl">
                <Image
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  fill
                  priority
                  className="object-cover object-center hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge 1: CS Engineering */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 glass-card p-3 rounded-2xl border-cyan-500/40 shadow-xl flex items-center gap-2.5 z-20 backdrop-blur-md hidden sm:flex"
              >
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-cyan-400">Computer Science</p>
                  <p className="text-xs font-bold text-white">Engineering</p>
                </div>
              </motion.div>

              {/* Floating Badge 2: Open to Hire */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-6 glass-card p-3 rounded-2xl border-purple-500/40 shadow-xl flex items-center gap-2.5 z-20 backdrop-blur-md hidden sm:flex"
              >
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Full Stack &amp; AI</p>
                  <p className="text-[10px] text-emerald-400 font-mono">Available for Hire</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 flex flex-col items-center justify-center"
        >
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-xs font-mono tracking-widest uppercase text-zinc-400 hover:text-cyan-400 transition-colors"
          >
            <span>Scroll Down</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="p-2 rounded-full glass-card border-white/10 group-hover:border-cyan-400/40"
            >
              <ChevronDown className="w-4 h-4 text-cyan-400" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
