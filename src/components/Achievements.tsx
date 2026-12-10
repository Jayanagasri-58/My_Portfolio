"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Award, Code2, Star, Trophy } from "lucide-react";
import { AchievementStat, portfolioConfig } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

function AnimatedCounter({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [value, setValue] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!start) return;
    if (shouldReduceMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1250;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [start, target, shouldReduceMotion]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

const accentStyles: Record<
  AchievementStat["accent"],
  { border: string; iconBg: string; number: string }
> = {
  cyan: {
    border: "border-purple-500/35 hover:border-purple-400/65 shadow-[0_0_24px_rgba(168,85,247,0.12)]",
    iconBg: "border-amber-400/30 from-amber-500/20 to-purple-500/10 text-amber-300",
    number: "bg-gradient-to-r from-fuchsia-300 to-purple-300 bg-clip-text text-transparent",
  },
  indigo: {
    border: "border-indigo-500/35 hover:border-indigo-400/65 shadow-[0_0_24px_rgba(99,102,241,0.12)]",
    iconBg: "border-indigo-400/30 from-indigo-500/20 to-blue-500/10 text-indigo-300",
    number: "bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent",
  },
  violet: {
    border: "border-blue-500/35 hover:border-cyan-400/65 shadow-[0_0_24px_rgba(59,130,246,0.12)]",
    iconBg: "border-cyan-400/30 from-cyan-500/20 to-blue-500/10 text-cyan-300",
    number: "bg-gradient-to-r from-sky-300 to-cyan-300 bg-clip-text text-transparent",
  },
  emerald: {
    border: "border-emerald-500/40 hover:border-emerald-400/75 shadow-[0_0_24px_rgba(16,185,129,0.12)]",
    iconBg: "border-emerald-400/30 from-emerald-500/20 to-teal-500/10 text-emerald-300",
    number: "text-emerald-300",
  },
};

const statIcons = [Trophy, Code2, Award, Star];

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="achievements" className="scroll-mt-24">
      <div
        ref={sectionRef}
        className="glass-card w-full rounded-2xl border border-purple-500/25 p-5 sm:p-6"
      >
        <SectionHeading
          eyebrow="Achievements"
          title="Numbers That Motivate Me"
          align="center"
        />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.achievements.map((item, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            const styles = accentStyles[item.accent];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`group flex flex-col justify-between rounded-xl border bg-[#070b1a]/90 p-3.5 text-center transition-all duration-300 hover:-translate-y-1 ${styles.border}`}
              >
                <div>
                  <div className="flex flex-col items-center gap-1.5">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-gradient-to-br ${styles.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    {item.id === "hackerrank" && (
                      <div className="flex items-center gap-0.5 text-amber-400" aria-label="3 stars">
                        <Star className="h-3 w-3 fill-amber-400" />
                        <Star className="h-3 w-3 fill-amber-400" />
                        <Star className="h-3 w-3 fill-amber-400" />
                      </div>
                    )}
                  </div>

                  <p className={`mt-2.5 text-2xl font-bold tracking-tight ${styles.number}`}>
                    <AnimatedCounter
                      target={item.targetNumber}
                      suffix={item.suffix}
                      start={isInView}
                    />
                  </p>

                  <h3 className="mt-1.5 text-xs font-semibold leading-snug text-white">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400">{item.detail}</p>
                </div>

                {item.badges && (
                  <div className="mt-2.5 flex flex-wrap justify-center gap-1 border-t border-white/10 pt-2.5">
                    {item.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-200"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
