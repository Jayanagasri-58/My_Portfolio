"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bell,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { portfolioConfig, ProjectItem } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { BrandIcon } from "@/components/SocialLinks";
import { useCardTilt } from "@/components/useCardTilt";

function CampusHubImageFreeGraphic({ reducedMotion }: { reducedMotion: boolean }) {
  const icons = [
    { Icon: ShieldCheck, label: "RBAC Auth", color: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10" },
    { Icon: KeyRound, label: "JWT", color: "text-indigo-300 border-indigo-400/30 bg-indigo-500/10" },
    { Icon: GitBranch, label: "Workflow", color: "text-purple-300 border-purple-400/30 bg-purple-500/10" },
    { Icon: Bell, label: "Alerts", color: "text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10" },
    { Icon: Database, label: "MongoDB", color: "text-sky-300 border-sky-400/30 bg-sky-500/10" },
  ];

  return (
    <div className="project-gradient-aura relative overflow-hidden rounded-xl border border-purple-400/25 bg-[#080B14]/90 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="font-mono text-[11px] font-medium text-slate-200">
            Full-Stack Approval Architecture
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          <Sparkles className="h-3 w-3" /> Live Sync
        </span>
      </div>

      {/* Decorative animated workflow signal graphic (no screenshot image) */}
      <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-[#060811]/80 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {icons.map(({ Icon, label, color }) => (
            <div
              key={label}
              title={label}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border ${color}`}
            >
              <Icon className="h-4 w-4" />
            </div>
          ))}
        </div>

        <svg
          viewBox="0 0 110 34"
          className="h-8 w-24 shrink-0"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M4 17 H34 L45 7 L60 27 L74 17 H106"
            stroke="url(#campusWaveGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="17" r="3" fill="#22d3ee" />
          <motion.circle
            cx="52"
            cy="17"
            r="3.2"
            fill="#c084fc"
            animate={reducedMotion ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.85, 1.25, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="96" cy="17" r="3" fill="#60a5fa" />
          <defs>
            <linearGradient id="campusWaveGrad" x1="4" y1="17" x2="106" y2="17" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22d3ee" />
              <stop offset="0.5" stopColor="#a855f7" />
              <stop offset="1" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function ChurnPredictionImageFreeGraphic({ reducedMotion }: { reducedMotion: boolean }) {
  const icons = [
    { Icon: BrainCircuit, label: "ML Models", color: "text-purple-300 border-purple-400/30 bg-purple-500/10" },
    { Icon: Activity, label: "SHAP", color: "text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10" },
    { Icon: TrendingUp, label: "ROC-AUC", color: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10" },
    { Icon: Layers, label: "Pipeline", color: "text-indigo-300 border-indigo-400/30 bg-indigo-500/10" },
    { Icon: Database, label: "7,043 Rows", color: "text-sky-300 border-sky-400/30 bg-sky-500/10" },
  ];

  const barHeights = [14, 22, 18, 28, 24, 30];

  return (
    <div className="project-gradient-aura relative overflow-hidden rounded-xl border border-blue-400/25 bg-[#080B14]/90 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/15 text-purple-300">
            <BrainCircuit className="h-4 w-4" />
          </span>
          <span className="font-mono text-[11px] font-medium text-slate-200">
            Predictive ML &amp; Explainability
          </span>
        </div>
        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2 py-0.5 font-mono text-[10px] text-purple-200">
          82.2% Acc
        </span>
      </div>

      {/* Decorative animated data visualization graphic (no screenshot image) */}
      <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-[#060811]/80 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {icons.map(({ Icon, label, color }) => (
            <div
              key={label}
              title={label}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border ${color}`}
            >
              <Icon className="h-4 w-4" />
            </div>
          ))}
        </div>

        <svg
          viewBox="0 0 110 34"
          className="h-8 w-24 shrink-0"
          aria-hidden="true"
          fill="none"
        >
          {barHeights.map((h, idx) => (
            <motion.rect
              key={idx}
              x={8 + idx * 14}
              y={32 - h}
              width="7"
              height={h}
              rx="2"
              fill={idx % 2 === 0 ? "rgba(56, 189, 248, 0.35)" : "rgba(168, 85, 247, 0.38)"}
              animate={
                reducedMotion
                  ? undefined
                  : { opacity: [0.45, 0.95, 0.45] }
              }
              transition={{ duration: 2.2, delay: idx * 0.2, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          <path
            d="M11 24 L25 16 L39 19 L53 10 L67 13 L81 6 L98 8"
            stroke="#22d3ee"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="81" cy="6" r="2.6" fill="#e879f9" />
        </svg>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const hasGithub = project.githubUrl.trim().length > 0;
  const hasDemo = project.liveDemoUrl.trim().length > 0;
  const tilt = useCardTilt(5);
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.006 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="project-card glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 transition-all duration-300 hover:border-cyan-400/45 sm:p-5"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-cyan-400/60 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

      <div>
        {/* Image-free animated header strip with project-specific tech icons & vector graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mb-4"
        >
          {project.visualType === "campus-hub" ? (
            <CampusHubImageFreeGraphic reducedMotion={shouldReduceMotion} />
          ) : (
            <ChurnPredictionImageFreeGraphic reducedMotion={shouldReduceMotion} />
          )}
        </motion.div>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Project 0{index + 1}
            </span>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-400">{project.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-lg border border-purple-400/20 bg-white/[0.03] px-2.5 py-1 text-right"
              >
                <p className="font-mono text-[10px] uppercase text-slate-500">{h.label}</p>
                <p className="text-xs font-semibold text-slate-200">{h.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {project.summary}
        </p>

        {/* Tech Stack Badges */}
        <div className="mt-4">
          <motion.ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
            {project.technologies.map((tech, techIndex) => (
              <motion.li
                key={tech}
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.28, delay: techIndex * 0.035 }}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-400/10 hover:text-indigo-200"
              >
                {tech}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/source inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-gradient-to-r from-cyan-400/10 via-indigo-400/10 to-purple-400/10 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-cyan-100 hover:shadow-[0_8px_28px_rgba(34,211,238,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <BrandIcon id="github" className="h-4 w-4" />
              <span>View Source Code</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/source:translate-x-1" />
            </a>
          )}

          {hasDemo && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/25"
            >
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="w-full">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've Built"
          subtitle="A couple of projects where intelligent systems meet useful experiences."
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {portfolioConfig.projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
