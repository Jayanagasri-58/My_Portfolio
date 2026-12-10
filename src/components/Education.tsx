"use client";

import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Education() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  return (
    <section id="education" className="scroll-mt-24">
      <div className="glass-card flex w-full flex-col justify-between rounded-2xl border border-purple-500/25 p-5 sm:p-7">
        <SectionHeading
          eyebrow="Education"
          title="My Academic Journey"
        />

        <div ref={timelineRef} className="relative mt-6 space-y-5">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-4 top-3 w-px bg-white/10"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-3 left-4 top-3 w-px origin-top bg-gradient-to-b from-purple-400 via-blue-400 to-cyan-300 shadow-[0_0_12px_rgba(139,92,246,0.55)]"
            style={{ scaleY: scrollYProgress }}
          />
          {portfolioConfig.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative pl-12"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`timeline-marker absolute left-2 top-5 flex h-4 w-4 items-center justify-center rounded-full border ${
                  edu.status === "Current"
                    ? "border-cyan-300 bg-cyan-400/25 shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                    : "border-purple-400/70 bg-[#0b0f20]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    edu.status === "Current" ? "bg-cyan-300" : "bg-purple-400"
                  }`}
                />
              </span>

              <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#080c1c]/80 p-4 transition-colors duration-200 hover:border-purple-400/35 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-slate-400">
                      {edu.period}
                    </span>
                    {edu.status === "Current" && (
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-200">
                        Pursuing
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{edu.institution}</p>
                </div>

                <span
                  className={`inline-flex shrink-0 self-start rounded-lg px-3 py-1.5 font-mono text-xs font-semibold sm:self-center ${
                    edu.status === "Current"
                      ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-200"
                      : "border border-purple-400/25 bg-purple-400/10 text-purple-200"
                  }`}
                >
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
