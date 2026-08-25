"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, Sparkles, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["hero", "sobre", "skills", "projetos", "contato"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Apresentação", href: "#hero", id: "hero" },
    { label: "Sobre Mim", href: "#sobre", id: "sobre" },
    { label: "Habilidades", href: "#skills", id: "skills" },
    { label: "Projetos", href: "#projetos", id: "projetos" },
    { label: "Contato", href: "#contato", id: "contato" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-6 transition-all duration-300">
      <nav
        className={`w-full max-w-5xl flex items-center justify-between px-5 py-3 rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0d14]/90 backdrop-blur-xl border border-zinc-800/80 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/5"
            : "bg-[#0d111a]/70 backdrop-blur-md border border-zinc-800/50"
        }`}
      >
        {/* Brand / Terminal Prompt */}
        <a
          href="#hero"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-white group"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
            <Terminal className="w-4 h-4" />
          </div>
          <span className="text-zinc-300 group-hover:text-white transition-colors">
            <span className="text-emerald-400 font-bold">&gt;</span> matheus
            <span className="text-zinc-500">.dev</span>
            <span className="animate-pulse text-emerald-400">_</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 text-xs font-medium font-mono text-zinc-400">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-200 block ${
                    isActive
                      ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 font-semibold"
                      : "hover:text-zinc-200 hover:bg-zinc-800/40"
                  }`}
                >
                  <span className="text-zinc-600 mr-1">$</span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-2">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-zinc-400 hover:text-white bg-zinc-900/80 hover:bg-blue-900/30 border border-zinc-800 hover:border-blue-500/50 transition-all hover:scale-105"
            title="LinkedIn de Matheus"
          >
            <LinkedinIcon className="w-4 h-4 text-blue-400" />
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-zinc-400 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 transition-all hover:scale-105"
            title="GitHub de Matheus"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="#contato"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold font-mono bg-gradient-to-r from-emerald-500 to-teal-500 text-black hover:from-emerald-400 hover:to-teal-400 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all hover:scale-105"
          >
            <Send className="w-3 h-3" />
            <span>Falar Comigo</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-[#0c1017]/95 backdrop-blur-2xl border border-zinc-800 rounded-3xl p-5 shadow-2xl z-50 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              ~/menu-navegacao
            </span>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
          </div>

          <ul className="flex flex-col gap-1.5 font-mono text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 rounded-2xl text-zinc-300 hover:text-emerald-400 hover:bg-zinc-800/50 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-zinc-600">cd {item.href}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-blue-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-emerald-500 text-black text-xs font-mono font-bold hover:bg-emerald-400 transition-colors"
            >
              <Send className="w-3 h-3" />
              Contato
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
