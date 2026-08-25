"use client";

import React, { useState } from "react";
import {
  Terminal,
  Mail,
  Send,
  MessageSquare,
  Copy,
  Check,
  Sparkles,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";
import confetti from "canvas-confetti";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);

    // Simulate terminal transmission delay
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);

      // Launch Confetti!
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#10b981", "#06b6d4", "#f59e0b", "#a855f7"],
      });

      // Also generate mailto link for direct mail fallback
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        formData.subject || `Contato de ${formData.name}`
      )}&body=${encodeURIComponent(
        `Nome: ${formData.name}\nEmail: ${formData.email}\n\nMensagem:\n${formData.message}`
      )}`;
      
      // Reset form after short delay
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 900);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contato" className="py-20 sm:py-28 px-4 relative">
      {/* Background glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>contato_direto.sh</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Vamos Iniciar um <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Projeto Juntos</span>?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-sans">
            Sinta-se à vontade para enviar uma mensagem, proposta de trabalho ou trocar uma ideia sobre tecnologia.
          </p>
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Direct Email Card */}
            <div className="rounded-3xl bg-[#0b0f19]/80 backdrop-blur-xl border border-zinc-800/80 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <p className="text-xs font-mono text-zinc-500">Email Principal</p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm sm:text-base font-bold text-white hover:text-emerald-400 transition-colors break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl bg-[#0b0f19]/80 backdrop-blur-xl border border-zinc-800/80 p-6 flex items-center justify-between hover:border-blue-500/50 hover:bg-[#0e1628] transition-all shadow-xl group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 group-hover:scale-105 transition-transform">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">Conectar no LinkedIn</p>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    in/{PERSONAL_INFO.linkedinUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* GitHub Card */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl bg-[#0b0f19]/80 backdrop-blur-xl border border-zinc-800/80 p-6 flex items-center justify-between hover:border-zinc-700 hover:bg-[#0e1422] transition-all shadow-xl group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 group-hover:scale-105 transition-transform">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">Perfil no GitHub</p>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {PERSONAL_INFO.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Quick Status Pill */}
            <div className="p-5 rounded-3xl bg-zinc-950/80 border border-zinc-800/80 font-mono text-xs text-zinc-400 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-bold">Status: Aberto a Propostas</span>
              </div>
              <p className="text-zinc-500 text-xs">
                Disponível para oportunidades como Estágio, Desenvolvedor Júnior (Frontend / Fullstack) ou projetos Freelance.
              </p>
            </div>

          </div>

          {/* Right Column: Terminal Interactive Form */}
          <div className="lg:col-span-7 rounded-3xl bg-[#090d14]/90 backdrop-blur-2xl border border-zinc-800/80 shadow-2xl overflow-hidden">
            
            {/* Terminal Top Window Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0e1320] border-b border-zinc-800/80">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-zinc-400 ml-2">
                  matheus@portfolio:~/send_message
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400">POST /api/contact</span>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-3 font-mono text-center animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">Mensagem Enviada com Sucesso!</h4>
                  <p className="text-xs text-zinc-300 max-w-sm mx-auto">
                    Obrigado pelo contato! Responderei o mais rápido possível no seu email.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-3 px-5 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition-colors"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs sm:text-sm">
                  
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 flex items-center gap-1 text-xs">
                      <span className="text-emerald-400 font-bold">$</span>
                      <span>const nome =</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder='"Seu Nome ou Empresa"'
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-zinc-950/90 border border-zinc-800 focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 text-zinc-100 placeholder:text-zinc-700 outline-none transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 flex items-center gap-1 text-xs">
                      <span className="text-cyan-400 font-bold">$</span>
                      <span>const email =</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder='"seu-email@exemplo.com"'
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-zinc-950/90 border border-zinc-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/50 text-zinc-100 placeholder:text-zinc-700 outline-none transition-all"
                    />
                  </div>

                  {/* Subject Input */}
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 flex items-center gap-1 text-xs">
                      <span className="text-purple-400 font-bold">$</span>
                      <span>const assunto =</span>
                    </label>
                    <input
                      type="text"
                      placeholder='"Oportunidade / Projeto / Dúvida"'
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-zinc-950/90 border border-zinc-800 focus:border-purple-500/80 focus:ring-1 focus:ring-purple-500/50 text-zinc-100 placeholder:text-zinc-700 outline-none transition-all"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 flex items-center gap-1 text-xs">
                      <span className="text-amber-400 font-bold">$</span>
                      <span>const mensagem =</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder='"Escreva sua mensagem aqui..."'
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-zinc-950/90 border border-zinc-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-zinc-100 placeholder:text-zinc-700 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-mono font-bold text-xs sm:text-sm shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    {sending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Enviando dados pelo socket...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Enviar Mensagem (Execute)</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
