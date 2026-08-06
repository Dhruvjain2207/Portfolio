"use client";

import { Mail, Heart, Code } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, TwitterXIcon, InstagramIcon } from "./SocialIcons";

export default function Footer() {
  const { personalInfo } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#experience" },
    { name: "Stats", href: "#achievements" },
    { name: "GitHub", href: "#github" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "GitHub", href: personalInfo.githubUrl, icon: GithubIcon },
    { name: "LinkedIn", href: personalInfo.linkedinUrl, icon: LinkedinIcon },
    { name: "Twitter", href: personalInfo.twitterUrl, icon: TwitterXIcon },
    { name: "Instagram", href: personalInfo.instagramUrl, icon: InstagramIcon },
    { name: "Email", href: `mailto:${personalInfo.email}`, icon: Mail },
  ];

  return (
    <footer className="glass-nav border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 shadow-md">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="gradient-text font-mono">&lt;{personalInfo.name.split(" ")[0]} /&gt;</span>
            </a>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
              Computer Science Engineering student crafting full-stack web applications, scalable APIs, and intelligent Generative AI agents.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-4 font-bold">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-zinc-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white hover:translate-x-1 transition-all inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Column */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-4 font-bold">
              Social Channels
            </h4>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass-card text-zinc-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all hover:scale-110"
                    aria-label={social.name}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit Line */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Designed &amp; Developed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>by</span>
            <span className="text-white font-semibold">{personalInfo.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
