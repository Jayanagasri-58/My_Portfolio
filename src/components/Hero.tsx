"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowDownRight, FileText, PlayCircle, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { BrandIcon } from "@/components/SocialLinks";
import HeroAiGlobe from "@/components/HeroAiGlobe";

const heroStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
};

const heroEntrance: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const heroParticles = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 47 + 11) % 100}%`,
  top: `${(index * 71 + 13) % 100}%`,
  delay: `${(index % 7) * -1.6}s`,
  duration: `${12 + (index % 6) * 2}s`,
  violet: index % 3 === 1,
}));

export default function Hero() {
  const roles = portfolioConfig.person.animatedRoles;
  const [displayedRole, setDisplayedRole] = useState(roles[0]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedRole(roles[0]);
      return;
    }

    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;
    let timeoutId: number;

    const typeNextCharacter = () => {
      const currentRole = roles[roleIndex];
      if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      } else if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        timeoutId = window.setTimeout(typeNextCharacter, 1300);
        return;
      }

      characterIndex += deleting ? -1 : 1;
      setDisplayedRole(roles[roleIndex].slice(0, characterIndex));
      timeoutId = window.setTimeout(typeNextCharacter, deleting ? 36 : 62);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 1300);
    return () => window.clearTimeout(timeoutId);
  }, [roles, shouldReduceMotion]);

  return (
    <section
      id="home"
      className="relative isolate py-6 sm:py-10"
      onPointerMove={(event) => {
        if (shouldReduceMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -inset-6 z-0 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_88%)]">
        <div className="hero-mesh-layer absolute -inset-[8%]" />
        <div className="bg-grid-pattern absolute inset-0 bg-[size:44px_44px] opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="hero-orb absolute -top-24 left-1/4 h-[340px] w-[340px] rounded-full bg-violet-600/18 blur-[100px]" />
        <div className="hero-orb hero-orb--indigo absolute right-1/5 top-16 h-[320px] w-[320px] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="hero-pointer-glow absolute inset-0" />
        {heroParticles.map((particle, index) => (
          <span
            key={index}
            className={`hero-particle${particle.violet ? " hero-particle--violet" : ""}`}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-8">
        {/* Hero Introduction */}
        <motion.div
          variants={heroStagger}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="w-full min-w-0 flex-1 lg:w-auto"
        >
          <motion.div
            variants={heroEntrance}
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/12 px-3 py-1 text-xs font-medium text-purple-200 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Hello, I&apos;m</span>
          </motion.div>

          <motion.h1
            variants={heroEntrance}
            className="mt-3.5 whitespace-nowrap text-[clamp(1.45rem,4vw,3.1rem)] font-bold leading-tight tracking-[-0.04em] text-white"
          >
            <span
              aria-hidden="true"
              className="hero-name-gradient inline-block whitespace-nowrap"
            >
              {Array.from(portfolioConfig.person.name).map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16, rotateX: -30 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 + index * 0.025, ease: "easeOut" }}
                  className="inline-block"
                >
                  {character === " " ? "\u00a0" : character}
                </motion.span>
              ))}
            </span>
            <span className="sr-only">{portfolioConfig.person.name}</span>
          </motion.h1>

          <motion.p
            variants={heroEntrance}
            className="mt-1.5 bg-gradient-to-r from-fuchsia-300 via-purple-300 to-cyan-300 bg-clip-text text-sm font-semibold tracking-wide text-transparent sm:text-base"
          >
            AI &amp; Machine Learning Student
          </motion.p>

          <motion.div variants={heroEntrance} className="mt-2 flex h-6 items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-gradient-animated font-mono text-xs font-semibold sm:text-[13px]">
              {displayedRole}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-3.5 border-r border-cyan-300 align-middle"
              />
            </span>
          </motion.div>

          <motion.p
            variants={heroEntrance}
            className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {portfolioConfig.person.heroIntro}
          </motion.p>

          <motion.div variants={heroEntrance} className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-500 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(59,130,246,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={portfolioConfig.person.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-400/25 bg-[#0c1022]/80 px-4 py-2.5 text-xs font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm"
            >
              <FileText className="h-4 w-4 text-cyan-300" />
              <span>View Resume</span>
            </a>
            <a
              href="#education"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-400/20 bg-[#0c1022]/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/45 hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm"
            >
              <PlayCircle className="h-4 w-4 text-purple-300" />
              <span>See My Journey</span>
            </a>
          </motion.div>

          <motion.div
            variants={heroEntrance}
            aria-label="Social media profiles"
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            {portfolioConfig.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} profile`}
                title={social.label}
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 shadow-[0_0_16px_rgba(124,58,237,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <BrandIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
            <a
              href={portfolioConfig.person.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Email via Gmail (${portfolioConfig.person.email})`}
              title={`Gmail: ${portfolioConfig.person.email}`}
              className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 shadow-[0_0_16px_rgba(124,58,237,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-purple-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <BrandIcon id="gmail" className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Continuously rotating 3D WebGL AI Globe */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-[355px] shrink-0 items-center justify-center lg:max-w-[375px]"
        >
          <HeroAiGlobe />
        </motion.div>
      </div>
    </section>
  );
}
