import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SocialIconRow } from "@/components/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-purple-500/20 bg-[#04060d] py-7">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="text-gradient-accent flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-violet-500/25 via-indigo-500/20 to-cyan-500/20 text-base font-black">
              {portfolioConfig.person.shortBrand}
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{portfolioConfig.person.name}</p>
              <p className="text-xs text-slate-400">Building. Learning. Innovating.</p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Built with Next.js, Tailwind CSS, Three.js &amp; Framer Motion.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <SocialIconRow variant="icon" />
            <a
              href={`mailto:${portfolioConfig.person.email}`}
              aria-label="Email Jaya"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-purple-400/25 bg-white/[0.03] px-3 text-xs text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-[0_0_18px_rgba(124,58,237,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(59,130,246,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
