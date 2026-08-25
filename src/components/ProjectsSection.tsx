"use client";

import React, { useState } from "react";
import { Terminal, ExternalLink, Sparkles, CheckCircle2, Copy, Check, Layers, Code2 } from "lucide-react";
import { GithubIcon } from "./Icons";
import { PROJECTS_DATA, Project } from "@/data/portfolioData";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const categories = ["Todos", "React / Next.js", "Fullstack / PHP", "Frontend Moderno"];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeCategory === "Todos") return true;
    return project.category === activeCategory;
  });

  const handleCopy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="projetos" className="py-20 sm:py-28 px-4 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-amber-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>projetos_destaque.sh</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projetos & <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">Trabalhos</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-sans">
            Aplicações desenvolvidas com foco em performance, código limpo e experiência do usuário.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                activeCategory === category
                  ? "bg-amber-400 text-black font-bold shadow-[0_0_20px_rgba(251,191,36,0.35)] scale-105"
                  : "bg-[#0c1017] hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-[#0b0f19]/90 backdrop-blur-2xl border border-zinc-800/80 hover:border-zinc-700/90 transition-all duration-300 overflow-hidden shadow-2xl flex flex-col justify-between group"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#0e1320] border-b border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-zinc-400 ml-2">
                    ~/projetos/{project.id}
                  </span>
                </div>

                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  {project.category}
                </span>
              </div>

              {/* Window Body */}
              <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-emerald-400 mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 pt-1">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-zinc-300 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions & CLI command */}
                <div className="space-y-3 pt-4 border-t border-zinc-850">
                  {/* CLI command copy block */}
                  <div
                    onClick={() => handleCopy(project.terminalCmd)}
                    className="flex items-center justify-between p-2.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 cursor-pointer font-mono text-xs transition-all"
                    title="Clique para copiar comando"
                  >
                    <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap pr-2">
                      <span className="text-amber-400 font-bold">$</span>
                      <span className="truncate">{project.terminalCmd}</span>
                    </div>
                    <div className="shrink-0 text-zinc-500">
                      {copiedCmd === project.terminalCmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-xs font-mono text-zinc-200 hover:text-white transition-all"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Ver Código</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-xs font-mono font-bold text-black transition-all shadow-md"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Acessar Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Repositories Prompt Banner */}
        <div className="text-center pt-4">
          <p className="text-xs font-mono text-zinc-500">
            Mais projetos e repositórios experimentais em desenvolvimento no meu GitHub.
          </p>
          <a
            href="https://github.com/matheusvicente-dev?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-all"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Explorar todos os repositórios no GitHub →</span>
          </a>
        </div>

      </div>
    </section>
  );
}
