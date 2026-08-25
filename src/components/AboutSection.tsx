"use client";

import React from "react";
import { User, GraduationCap, Code2, Sparkles, Terminal, MapPin, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function AboutSection() {
  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
      title: "Análise e Desenvolvimento de Sistemas",
      subtitle: "Formação Superior (ADS)",
      description: "Estudo contínuo em engenharia de software, modelagem de dados, algoritmos e boas práticas de arquitetura.",
    },
    {
      icon: <Code2 className="w-5 h-5 text-cyan-400" />,
      title: "Foco Fullstack",
      subtitle: "Frontend & Backend",
      description: "Construção de interfaces interativas com React e Next.js combinadas com regras de negócio em PHP e APIs REST.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-purple-400" />,
      title: "Segurança & Banco de Dados",
      subtitle: "SQL, MySQL & Boas Práticas",
      description: "Modelagem relacional, consultas otimizadas, transações e desenvolvimento protegido contra vulnerabilidades (SQL Injection, XSS).",
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: "Performance & UI/UX",
      subtitle: "Design Fluido & Responsivo",
      description: "Cuidado minucioso com tempos de resposta, transições suaves, usabilidade em qualquer tamanho de tela e código limpo.",
    },
  ];

  return (
    <section id="sobre" className="py-20 sm:py-28 px-4 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>sobre_mim.json</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Quem é <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Matheus Vicente</span>?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-sans">
            Conheça minha trajetória, objetivos profissionais e fundamentos técnicos.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Profile Story Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0b0f19]/80 backdrop-blur-xl border border-zinc-800/80 p-6 sm:p-8 space-y-6 flex flex-col justify-between hover:border-zinc-700/80 transition-all shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-lg">
                    MV
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{PERSONAL_INFO.name}</h3>
                    <p className="text-xs font-mono text-zinc-400">{PERSONAL_INFO.education}</p>
                    <p className="text-[11px] font-mono text-emerald-400">Atuação: {PERSONAL_INFO.experienceContext}</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              <div className="space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed font-sans pt-2">
                <p>
                  Sou estudante de <strong className="text-white">Análise e Desenvolvimento de Sistemas (ADS)</strong> e atuo profissionalmente no{" "}
                  <strong className="text-white">{PERSONAL_INFO.experienceContext}</strong>, combinando vivência prática de ambientes corporativos com o desenvolvimento de software moderno.
                </p>
                <p>
                  Meu foco de especialização abrange o ecossistema <span className="text-cyan-400 font-mono font-semibold">JavaScript/TypeScript (React, Next.js)</span> no front-end, 
                  aliado ao desenvolvimento de APIs e lógica de negócio em <span className="text-purple-400 font-mono font-semibold">PHP</span> e manipulação estruturada de bancos relacionais com <span className="text-amber-400 font-mono font-semibold">SQL (MySQL/PostgreSQL)</span>.
                </p>
                <p className="text-zinc-400 text-xs sm:text-sm">
                  Compromisso com raciocínio lógico estruturado, padrões de projeto limpos, segurança de dados e criação de interfaces centradas na experiência do usuário.
                </p>
              </div>
            </div>

            {/* Terminal snippet footer in card */}
            <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 font-mono text-xs text-zinc-400 space-y-1">
              <div className="flex items-center justify-between text-zinc-500 text-[11px] pb-1 border-b border-zinc-800/50">
                <span>terminal preview</span>
                <span className="text-emerald-400 font-semibold">status: active</span>
              </div>
              <p className="text-zinc-300 pt-1">
                <span className="text-emerald-400">$</span> echo $OBJECTIVE
              </p>
              <p className="text-cyan-300">
                &quot;Evoluir continuamente como desenvolvedor, contribuindo em projetos desafiadores e com impacto real.&quot;
              </p>
            </div>
          </div>

          {/* Right Highlights Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-[#0b0f19]/70 backdrop-blur-xl border border-zinc-800/80 p-5 hover:border-emerald-500/40 hover:bg-[#0e1422]/90 transition-all space-y-2 group shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 px-2.5 py-0.5 rounded-full bg-zinc-900/90 border border-zinc-800">
                    {item.subtitle}
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white pt-1">{item.title}</h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">{item.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
