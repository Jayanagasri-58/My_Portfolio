"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Code2, Database, Globe2, Rocket } from "lucide-react";
import { portfolioConfig, SkillCategory } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { useCardTilt } from "@/components/useCardTilt";

const categoryMeta: Record<
  string,
  {
    Icon: React.ComponentType<{ className?: string }>;
    iconStyle: string;
    borderStyle: string;
    dotStyle: string;
  }
> = {
  languages: {
    Icon: Code2,
    iconStyle: "border-purple-400/35 bg-purple-500/15 text-purple-300 shadow-[0_0_16px_rgba(168,85,247,0.28)]",
    borderStyle: "border-purple-500/25 hover:border-purple-400/55",
    dotStyle: "bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.85)]",
  },
  "web-dev": {
    Icon: Globe2,
    iconStyle: "border-blue-400/35 bg-blue-500/15 text-blue-300 shadow-[0_0_16px_rgba(59,130,246,0.28)]",
    borderStyle: "border-blue-500/25 hover:border-blue-400/55",
    dotStyle: "bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.85)]",
  },
  "ai-ml": {
    Icon: BrainCircuit,
    iconStyle: "border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-300 shadow-[0_0_16px_rgba(232,121,249,0.28)]",
    borderStyle: "border-fuchsia-500/25 hover:border-fuchsia-400/55",
    dotStyle: "bg-fuchsia-400 shadow-[0_0_6px_rgba(232,121,249,0.85)]",
  },
  databases: {
    Icon: Database,
    iconStyle: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.28)]",
    borderStyle: "border-cyan-500/25 hover:border-cyan-400/55",
    dotStyle: "bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.85)]",
  },
  tools: {
    Icon: Rocket,
    iconStyle: "border-indigo-400/35 bg-indigo-500/15 text-indigo-300 shadow-[0_0_16px_rgba(129,140,248,0.28)]",
    borderStyle: "border-indigo-500/25 hover:border-indigo-400/55",
    dotStyle: "bg-indigo-400 shadow-[0_0_6px_rgba(129,140,248,0.85)]",
  },
};

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const meta = categoryMeta[category.id] ?? categoryMeta.languages;
  const Icon = meta.Icon;
  const tilt = useCardTilt(2.5);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`glass-card group relative flex min-h-[220px] flex-col overflow-hidden rounded-2xl p-4 transition-colors duration-300 ${meta.borderStyle}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-cyan-400/50 opacity-45 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="flex flex-col items-center text-center">
        <motion.span
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3 + index * 0.2, repeat: Infinity, ease: "easeInOut" }}
          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.iconStyle}`}
        >
          <Icon className="h-5 w-5" />
        </motion.span>
        <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white">
          {category.title}
        </h3>
      </div>

      <ul className="mt-3.5 space-y-2" aria-label={category.title}>
        {category.skills.map((skill, skillIndex) => (
          <motion.li
            key={skill}
            initial={{ opacity: 0, x: -4 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.25, delay: index * 0.05 + skillIndex * 0.02 }}
            className="flex items-center gap-2 text-xs leading-tight text-slate-300"
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${meta.dotStyle}`} />
            <span className="break-words">{skill}</span>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="w-full">
        <SectionHeading
          eyebrow="Technical Skills"
          title="My Tech Toolbox"
          align="center"
        />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {portfolioConfig.skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
