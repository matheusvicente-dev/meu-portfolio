"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, Copy, Check, Trash2 } from "lucide-react";
import { PERSONAL_INFO, SKILLS_DATA, PROJECTS_DATA, TERMINAL_COMMANDS_HELP } from "@/data/portfolioData";
import confetti from "canvas-confetti";

interface CommandOutput {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export default function TerminalSimulator() {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  // Initialize terminal on mount
  useEffect(() => {
    const initialWelcome: CommandOutput = {
      id: "init",
      command: "portfolio --init",
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      output: (
        <div className="space-y-2 text-xs sm:text-sm font-mono">
          <div className="text-emerald-400 font-semibold flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Sistema inicializado com sucesso. Ambiente: Next.js + React 19
          </div>
          <p className="text-zinc-400">
            Olá! Eu sou <span className="text-white font-bold">{PERSONAL_INFO.name}</span>, {PERSONAL_INFO.role}.
          </p>
          <p className="text-zinc-500 text-xs">
            💡 Digite <span className="text-emerald-400 font-semibold">help</span> para listar comandos ou clique nos atalhos abaixo:
          </p>
        </div>
      ),
    };
    setHistory([initialWelcome]);
  }, []);

  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(null);

    const lower = trimmed.toLowerCase();
    const now = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const outputId = Math.random().toString(36).substring(7);

    let resultNode: React.ReactNode;

    switch (lower) {
      case "help":
        resultNode = (
          <div className="space-y-1.5 text-xs sm:text-sm font-mono">
            <p className="text-cyan-400 font-semibold mb-2">Comandos disponíveis no shell:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-zinc-300">
              {TERMINAL_COMMANDS_HELP.map((item) => (
                <div
                  key={item.cmd}
                  onClick={() => executeCommand(item.cmd)}
                  className="p-2 rounded-xl bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800/80 cursor-pointer transition-all flex items-start gap-2"
                >
                  <span className="text-emerald-400 font-bold">$ {item.cmd}</span>
                  <span className="text-zinc-400 text-xs">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "about":
      case "sobre":
        resultNode = (
          <div className="space-y-2 text-xs sm:text-sm font-mono text-zinc-300">
            <p className="text-emerald-400 font-bold">~/matheus/sobre.md</p>
            <p>{PERSONAL_INFO.bio}</p>
            <div className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs space-y-1">
              <p>
                <span className="text-cyan-400">Formação:</span> {PERSONAL_INFO.education}
              </p>
              <p>
                <span className="text-cyan-400">Localização:</span> {PERSONAL_INFO.location}
              </p>
              <p>
                <span className="text-cyan-400">Status:</span>{" "}
                <span className="text-emerald-400 font-semibold">{PERSONAL_INFO.status}</span>
              </p>
            </div>
          </div>
        );
        break;

      case "skills":
      case "tech":
      case "stack":
        resultNode = (
          <div className="space-y-2 text-xs sm:text-sm font-mono">
            <p className="text-purple-400 font-bold">Tecnologias & Habilidades:</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SKILLS_DATA.map((s) => (
                <span
                  key={s.name}
                  className="px-2.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-200 flex items-center gap-1.5"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        );
        break;

      case "projects":
      case "projetos":
        resultNode = (
          <div className="space-y-3 text-xs sm:text-sm font-mono">
            <p className="text-amber-400 font-bold">Projetos em Destaque ({PROJECTS_DATA.length}):</p>
            <div className="space-y-2">
              {PROJECTS_DATA.map((p) => (
                <div key={p.id} className="p-2.5 rounded-2xl bg-zinc-900/70 border border-zinc-800/80">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">{p.title}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {p.category}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-xs mt-1">{p.tagline}</p>
                  <div className="mt-2 flex gap-2">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-cyan-400 hover:underline"
                    >
                      → Ver no GitHub
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "contact":
      case "contato":
      case "email":
        resultNode = (
          <div className="space-y-2 text-xs sm:text-sm font-mono">
            <p className="text-emerald-400 font-bold">Canais de Contato & Redes:</p>
            <ul className="space-y-1.5 text-zinc-300 text-xs">
              <li>
                📧 Email:{" "}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white hover:text-emerald-400 underline">
                  {PERSONAL_INFO.email}
                </a>
              </li>
              <li>
                💼 LinkedIn:{" "}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  in/{PERSONAL_INFO.linkedinUsername}
                </a>
              </li>
              <li>
                🐙 GitHub:{" "}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  github.com/{PERSONAL_INFO.githubUsername}
                </a>
              </li>
            </ul>
          </div>
        );
        break;

      case "linkedin":
        resultNode = (
          <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-300 space-y-2 font-mono text-xs sm:text-sm">
            <p className="font-bold text-white flex items-center gap-1.5">
              💼 Perfil LinkedIn Oficial:
            </p>
            <p className="text-zinc-300 text-xs">
              Matheus Vicente dos Santos Pinto — {PERSONAL_INFO.education}
            </p>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:underline"
            >
              → Abrir {PERSONAL_INFO.linkedin} ↗
            </a>
          </div>
        );
        break;

      case "sudo hire":
      case "hire":
      case "contratar":
        // Trigger confetti celebration!
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#10b981", "#06b6d4", "#8b5cf6", "#f59e0b"],
        });
        resultNode = (
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2 font-mono text-xs sm:text-sm">
            <p className="font-bold flex items-center gap-1.5 text-emerald-400">
              <Sparkles className="w-4 h-4" /> [SUCESSO]: Acesso de contratação autorizado!
            </p>
            <p className="text-zinc-300">
              Obrigado pelo interesse! Estou super motivado para agregar valor em equipes ágeis e projetos inovadores.
            </p>
            <div className="pt-2">
              <a
                href="#contato"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500 text-black font-bold text-xs hover:bg-emerald-400 transition-colors"
              >
                Enviar proposta / Iniciar conversa →
              </a>
            </div>
          </div>
        );
        break;

      case "clear":
      case "cls":
        setHistory([]);
        setInputVal("");
        return;

      case "whoami":
        resultNode = (
          <p className="text-xs sm:text-sm font-mono text-zinc-300">
            guest_recruiter@portfolio-visitor (Permissão: Read & Connect)
          </p>
        );
        break;

      case "date":
        resultNode = (
          <p className="text-xs sm:text-sm font-mono text-zinc-300">
            {new Date().toLocaleString("pt-BR", { dateStyle: "full", timeStyle: "medium" })}
          </p>
        );
        break;

      default:
        resultNode = (
          <div className="text-xs sm:text-sm font-mono text-rose-400">
            <p>Comando não reconhecido: &quot;{trimmed}&quot;</p>
            <p className="text-zinc-500 text-xs mt-1">
              Digite <span className="text-emerald-400 font-semibold cursor-pointer" onClick={() => executeCommand("help")}>help</span> para ver os comandos aceitos.
            </p>
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: outputId,
        command: trimmed,
        output: resultNode,
        timestamp: now,
      },
    ]);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      const nextIndex = historyIndex === null ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputVal(commandHistory[nextIndex]);
    } else if (e.key === "ArrowDown") {
      if (historyIndex === null) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex < commandHistory.length) {
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex]);
      } else {
        setHistoryIndex(null);
        setInputVal("");
      }
    }
  };

  const copyTerminalContent = () => {
    const text = history.map((h) => `$ ${h.command}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickPills = ["help", "skills", "projects", "linkedin", "sudo hire"];

  return (
    <div className="w-full rounded-3xl overflow-hidden bg-[#090d14]/90 backdrop-blur-2xl border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-all">
      {/* Terminal Top Window Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0c101a] border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block shadow-sm" />
          </div>
          <div className="h-4 w-[1px] bg-zinc-800 mx-1.5" />
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-zinc-300 font-semibold">matheus@portfolio</span>
            <span className="text-zinc-600">:</span>
            <span className="text-cyan-400">~</span>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setHistory([]);
            }}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 transition-colors"
            title="Limpar terminal"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={copyTerminalContent}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 transition-colors"
            title="Copiar histórico"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div
        ref={terminalContainerRef}
        className="p-4 sm:p-5 max-h-[340px] sm:max-h-[380px] overflow-y-auto space-y-4 font-mono select-text"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item) => (
          <div key={item.id} className="space-y-1.5 animate-fadeIn">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">$</span>
                <span className="text-zinc-200 font-semibold">{item.command}</span>
              </div>
              <span className="text-[10px] text-zinc-600 font-mono">{item.timestamp}</span>
            </div>
            <div className="pl-4 border-l border-zinc-800/60 text-zinc-300">{item.output}</div>
          </div>
        ))}
      </div>

      {/* Terminal Input Row & Quick Pills */}
      <div className="p-3 bg-[#0a0e17] border-t border-zinc-800/80 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1 pl-1">
            <span>&gt;</span>
            <span className="text-zinc-500 font-normal">matheus $</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="digite 'help' ou escolha um comando..."
            className="flex-1 bg-transparent text-xs sm:text-sm font-mono text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
          <button
            onClick={() => executeCommand(inputVal)}
            className="p-1.5 rounded-xl bg-zinc-800/80 hover:bg-emerald-500 hover:text-black text-zinc-300 transition-all"
            title="Executar comando"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-0.5 scrollbar-none">
          <span className="text-[10px] font-mono text-zinc-600 shrink-0">Sugestões:</span>
          {quickPills.map((pill) => (
            <button
              key={pill}
              onClick={() => executeCommand(pill)}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-zinc-900 hover:bg-emerald-500/20 hover:text-emerald-300 text-zinc-400 border border-zinc-800/80 shrink-0 transition-all"
            >
              $ {pill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
