"use client";

import React from "react";
import { motion } from "framer-motion";
import { Puzzle, Users, Zap } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const focusIcons = [
  { Icon: Puzzle, style: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300" },
  { Icon: Zap, style: "border-purple-400/30 bg-purple-500/15 text-fuchsia-300" },
  { Icon: Users, style: "border-blue-400/30 bg-blue-500/15 text-sky-300" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="glass-card relative w-full overflow-hidden rounded-2xl border border-purple-500/25 p-5 shadow-[0_0_40px_rgba(99,102,241,0.1)] sm:p-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/70 to-cyan-400/60"
        />
        {/* Decorative dot matrix in top-right matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-5 hidden grid-cols-6 gap-2 opacity-30 sm:grid"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className={`h-1 w-1 rounded-full ${
                i % 3 === 0 ? "bg-cyan-400" : "bg-purple-400"
              }`}
            />
          ))}
        </div>

        <SectionHeading
          eyebrow="About Me"
          title="Get to know me!"
          subtitle="Curious by nature. Driven to build technology that solves real problems."
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
        >
          {portfolioConfig.about.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </motion.div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {portfolioConfig.about.focusAreas.map((area, idx) => {
            const { Icon, style } = focusIcons[idx % focusIcons.length];
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group rounded-xl border border-purple-400/20 bg-[#080c1c]/80 p-3 transition-all duration-300 hover:border-cyan-400/40 hover:bg-[#0c1228]"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105 ${style}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-xs font-semibold text-white sm:text-[13px]">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-400">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
