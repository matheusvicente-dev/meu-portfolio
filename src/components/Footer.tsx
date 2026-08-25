"use client";

import React from "react";
import { Terminal, ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full py-12 px-4 border-t border-zinc-800/80 bg-[#07090e] mt-12 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-zinc-400">
        
        {/* Left Info & Terminal Status */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="text-zinc-300 font-semibold">matheus@portfolio:~$</span>
            <span className="text-emerald-400">exit 0</span>
          </div>
          <span className="hidden sm:inline text-zinc-700">|</span>
          <span className="text-zinc-500">
            © {new Date().getFullYear()} Matheus Vicente. Todos os direitos reservados.
          </span>
        </div>

        {/* Center & Tech Info */}
        <div className="text-zinc-500 flex items-center gap-1.5">
          <span>Construído com</span>
          <span className="text-zinc-300">Next.js</span>
          <span>&</span>
          <span className="text-zinc-300">Tailwind CSS</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-all"
            title="Voltar ao topo"
          >
            <span>Topo</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
          </button>
        </div>

      </div>
    </footer>
  );
}
