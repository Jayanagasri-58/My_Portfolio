"use client";

import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  compact?: boolean;
}

const headingSequence: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const headingItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const wordSequence: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 14, rotateX: -20 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  compact = false,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      variants={headingSequence}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`${isCentered ? "mx-auto text-center" : ""}`}
    >
      <motion.div
        variants={headingItem}
        className={`inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-fuchsia-300/90 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-5 bg-gradient-to-r from-purple-400 to-cyan-400" />
        <span>{eyebrow}</span>
        {isCentered && <span className="h-px w-5 bg-gradient-to-r from-cyan-400 to-purple-400" />}
      </motion.div>
      <motion.h2
        variants={wordSequence}
        aria-label={title}
        className={`mt-1.5 font-bold tracking-tight text-white ${
          compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {title.split(/\s+/).map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            variants={wordReveal}
            className="mr-[0.26em] inline-block"
          >
            {word}
          </motion.span>
        ))}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={headingItem}
          className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
