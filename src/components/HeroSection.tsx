"use client";

import { ArrowDownRight, Terminal, Sparkles, Send, Code, Database, Layers } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";
import TerminalSimulator from "./TerminalSimulator";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center justify-center overflow-hidden px-4"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[250px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370f_1px,transparent_1px),linear-gradient(to_bottom,#1f29370f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Status / Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Disponível para novos projetos & vagas</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <div className="font-mono text-sm sm:text-base text-zinc-400 flex items-center gap-2">
                <span className="text-emerald-400 font-bold">&gt;</span>
                <span>Olá, mundo! Me chamo</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Matheus <br />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  Vicente
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-mono text-zinc-300 font-medium pt-1">
                Desenvolvedor Web Fullstack
              </p>
            </div>

            {/* Description / Summary */}
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed font-sans">
              Estudante de <span className="text-zinc-200 font-semibold">Análise e Desenvolvimento de Sistemas (ADS)</span>. 
              Focado na criação de interfaces modernas com <span className="text-cyan-400 font-mono">React</span> & <span className="text-white font-mono">Next.js</span>, 
              além de arquiteturas backend em <span className="text-purple-400 font-mono">PHP</span> e bancos de dados <span className="text-amber-400 font-mono">SQL</span>.
            </p>

            {/* Quick Tech Highlights Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs text-zinc-400">
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-300">
                <Code className="w-3.5 h-3.5 text-cyan-400" /> React & Next.js
              </span>
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-300">
                <Layers className="w-3.5 h-3.5 text-purple-400" /> PHP & MVC
              </span>
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-300">
                <Database className="w-3.5 h-3.5 text-amber-400" /> MySQL & SQL
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#projetos"
                className="group flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs sm:text-sm font-bold bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] transition-all hover:scale-105"
              >
                <span>Ver Projetos</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contato"
                className="flex items-center gap-2 px-5 py-3 rounded-full font-mono text-xs sm:text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-800 transition-all hover:scale-105"
              >
                <Send className="w-3.5 h-3.5 text-emerald-400" />
                <span>Entrar em Contato</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-zinc-900 hover:bg-blue-900/30 text-blue-400 hover:text-white border border-zinc-800 hover:border-blue-500/50 transition-all hover:scale-105"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-all hover:scale-105"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Simulator */}
          <div className="lg:col-span-6 w-full">
            <div className="relative group">
              {/* Outer Decorative Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-purple-500/20 rounded-[2.5rem] blur-xl opacity-60 group-hover:opacity-100 transition duration-700 pointer-events-none" />
              <TerminalSimulator />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
