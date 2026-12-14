"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PERSONAL_INFO,
  PROJECTS_DATA,
  SMALL_PROJECTS_DATA,
} from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { triggerOpenFolder } from "./SmallProjectsFolder";

export default function HeroSection() {
  const leadProject = PROJECTS_DATA[0];
  const folderCount = String(SMALL_PROJECTS_DATA.length).padStart(2, "0");

  return (
    <section
      id="topo"
      className="py-10 sm:py-14 lg:py-16 border-b border-border-soft"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Coluna esquerda: posicionamento humano e direto */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="inline-flex flex-wrap items-center gap-2 font-mono text-[12.5px] text-ink-secondary">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-border-soft text-ink font-medium">
                <span
                  className="w-[7px] h-[7px] rounded-[2px] bg-teal"
                  aria-hidden="true"
                />
                {PERSONAL_INFO.heroEyebrow}
              </span>
              <span>{PERSONAL_INFO.heroAvailability}</span>
            </div>

            <h1 className="font-display font-bold text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.05] tracking-[-0.028em] text-ink">
              Software web e ferramentas feitas{" "}
              <span className="hero-title-mark">na prática</span>.
            </h1>

            <p className="max-w-[52ch] text-[17px] leading-[1.6] text-ink-secondary">
              {PERSONAL_INFO.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projetos"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border-[1.5px] border-ink bg-accent hover:bg-accent-hover font-semibold text-sm text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-colors"
              >
                <span>Ver projetos</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border-[1.5px] border-ink bg-surface hover:bg-surface-soft font-semibold text-sm text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border-[1.5px] border-ink bg-surface hover:bg-surface-soft font-semibold text-sm text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3.5 border-t border-border-soft text-[13.5px] text-ink-secondary">
              <span>
                <strong className="text-ink font-semibold">
                  {PROJECTS_DATA.length}
                </strong>{" "}
                projetos principais
              </span>
              <span>
                <strong className="text-ink font-semibold">
                  {SMALL_PROJECTS_DATA.length}
                </strong>{" "}
                utilitários desktop na pasta
              </span>
              <span>
                <strong className="text-ink font-semibold">Foco:</strong>{" "}
                Fullstack, Dados &amp; AppSec
              </span>
            </div>
          </div>

          {/* Coluna direita: print real do projeto em produção + atalho para a Pasta Kraft */}
          <div
            className="lg:col-span-6 flex flex-col gap-4"
            aria-label="Vitrine rápida do trabalho"
          >
            <div className="bg-surface border-[1.5px] border-ink rounded-xl shadow-tactile-md overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-surface-soft border-b-[1.5px] border-ink font-mono text-xs text-ink-secondary">
                <span className="font-medium text-ink">
                  Em produção · {leadProject.title}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#E1EFEA] border border-teal text-teal text-[11px] font-medium">
                  Vercel + Supabase
                </span>
              </div>

              <div className="p-3 sm:p-3.5 bg-surface">
                <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-border-soft bg-canvas">
                  <Image
                    src={leadProject.image}
                    alt={leadProject.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-ink-secondary">
                    Cardápio meia-a-meia · KDS 58/80mm · RPC{" "}
                    <code className="text-ink">place_order</code>
                  </span>
                  {leadProject.liveUrl && (
                    <a
                      href={leadProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-medium text-teal hover:underline"
                    >
                      <span>Abrir ao vivo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Atalho tátil direto para a Pasta de Pequenos Projetos & Feitos */}
            <button
              type="button"
              onClick={() => triggerOpenFolder()}
              className="w-full flex items-center justify-between gap-3.5 px-4 py-3 bg-folder hover:bg-folder-tab border-[1.5px] border-ink rounded-lg shadow-tactile-sm hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-tactile-md active:translate-x-0.5 active:translate-y-0.5 active:shadow-none text-left transition-transform duration-150"
            >
              <span className="flex items-center gap-3 min-w-0">
                <svg
                  className="w-[38px] h-[30px] shrink-0"
                  viewBox="0 0 40 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 6C2 4.34 3.34 3 5 3H15L18.2 7H35C36.66 7 38 8.34 38 10V27C38 28.66 36.66 30 35 30H5C3.34 30 2 28.66 2 27V6Z"
                    fill="#E6BF5A"
                    stroke="#23251D"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="7"
                    y="8"
                    width="26"
                    height="9"
                    rx="2"
                    fill="#FCFCFA"
                    stroke="#23251D"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M2 13H38V27C38 28.66 36.66 30 35 30H5C3.34 30 2 28.66 2 27V13Z"
                    fill="#F3D37A"
                    stroke="#23251D"
                    strokeWidth="1.6"
                  />
                </svg>
                <span className="min-w-0">
                  <span className="block font-display font-bold text-[15px] leading-tight text-ink">
                    Pasta: Pequenos Projetos &amp; Feitos ({folderCount})
                  </span>
                  <span className="block text-[12.5px] text-[#3A382C] truncate">
                    Gatinho Pixel e Taskbar Media Player em Python para Windows
                  </span>
                </span>
              </span>

              <span className="font-mono text-xs font-medium px-2 py-1 rounded bg-surface border border-ink text-ink shrink-0">
                Abrir pasta →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
