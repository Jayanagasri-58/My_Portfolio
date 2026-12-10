"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-cyan-300 via-indigo-400 to-fuchsia-400 shadow-[0_0_14px_rgba(34,211,238,0.65)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
