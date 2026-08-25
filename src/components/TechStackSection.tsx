"use client";

import React, { useState } from "react";
import {
  Code2,
  Terminal,
  Server,
  Database,
  Layers,
  Sparkles,
  Copy,
  Check,
  Cpu,
  Globe,
  FileCode,
  Palette,
  GitBranch,
  DatabaseBackup,
} from "lucide-react";
import { SKILLS_DATA, PERSONAL_INFO, Skill } from "@/data/portfolioData";

export default function TechStackSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const filterTabs = [
    { id: "all", label: "Todas as Tecnologias", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "frontend", label: "Frontend", icon: <Code2 className="w-3.5 h-3.5" /> },
    { id: "backend", label: "Backend", icon: <Server className="w-3.5 h-3.5" /> },
    { id: "database", label: "Bancos de Dados", icon: <Database className="w-3.5 h-3.5" /> },
    { id: "tools", label: "DevOps & Ferramentas", icon: <Terminal className="w-3.5 h-3.5" /> },
  ];

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    if (selectedFilter === "all") return true;
    return skill.category === selectedFilter;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Atom":
      case "Layers":
        return <Layers className="w-6 h-6 text-cyan-400" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-amber-400" />;
      case "FileCode":
        return <FileCode className="w-6 h-6 text-blue-400" />;
      case "Palette":
        return <Palette className="w-6 h-6 text-sky-400" />;
      case "Globe":
        return <Globe className="w-6 h-6 text-orange-400" />;
      case "Server":
        return <Server className="w-6 h-6 text-purple-400" />;
      case "Cpu":
        return <Cpu className="w-6 h-6 text-emerald-400" />;
      case "Database":
      case "DatabaseBackup":
        return <Database className="w-6 h-6 text-blue-400" />;
      case "GitBranch":
        return <GitBranch className="w-6 h-6 text-rose-400" />;
      default:
        return <Terminal className="w-6 h-6 text-emerald-400" />;
    }
  };

  const handleCopyCmd = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>tech_stack.config</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Habilidades & <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-sans">
            Tecnologias, linguagens e ferramentas que utilizo no dia a dia para desenvolver soluções de ponta.
          </p>
        </div>

        {/* Filter Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono transition-all ${
                selectedFilter === tab.id
                  ? "bg-emerald-500 text-black font-bold shadow-[0_0_20px_rgba(16,185,129,0.35)] scale-105"
                  : "bg-[#0c1017] hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-3xl bg-[#0b0f19]/80 backdrop-blur-xl border border-zinc-800/80 p-5 hover:border-zinc-700/90 transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-1 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:scale-110 transition-transform">
                    {getIcon(skill.iconName)}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:border-emerald-500/30 group-hover:text-emerald-300 transition-colors">
                    {skill.level}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans mt-1 leading-relaxed">
                    {skill.experience}
                  </p>
                </div>
              </div>

              {/* Terminal command snippet on card */}
              <div
                onClick={() => handleCopyCmd(skill.command)}
                className="flex items-center justify-between p-2.5 rounded-2xl bg-zinc-950/80 border border-zinc-900 group-hover:border-zinc-800 text-zinc-400 hover:text-zinc-200 cursor-pointer font-mono text-[11px] transition-all"
                title="Clique para copiar comando"
              >
                <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap pr-2">
                  <span className="text-emerald-400 font-bold">$</span>
                  <span className="truncate">{skill.command}</span>
                </div>
                <div className="shrink-0 text-zinc-500">
                  {copiedCmd === skill.command ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Terminal Insight Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0d1424] via-[#0f172a] to-[#0d1424] border border-zinc-800/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Aprendizado & Evolução Contínua</span>
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Sempre explorando novas ferramentas e padrões da indústria
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Praticando arquitetura limpa, segurança em banco de dados, integração de APIs e interfaces com alta retenção visual.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-full font-mono text-xs font-bold bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700/80 hover:border-emerald-500/50 transition-all flex items-center gap-2 hover:scale-105"
          >
            <GitBranch className="w-4 h-4 text-emerald-400" />
            <span>Ver Commits no GitHub</span>
          </a>
        </div>

      </div>
    </section>
  );
}
