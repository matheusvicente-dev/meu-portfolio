"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { PROJECTS_DATA, type FlagshipProject } from "@/data/portfolioData";
import SmallProjectsFolder from "./SmallProjectsFolder";

const STATUS_STYLE: Record<FlagshipProject["statusTone"], string> = {
  commercial: "bg-[#E1EFEA] border-teal text-teal",
  wip: "bg-[#FDF3D7] border-[#C79218] text-[#6B4900]",
  team: "bg-surface-soft border-ink text-ink",
};

export default function ProjectsSection() {
  const [zoomedProject, setZoomedProject] = useState<FlagshipProject | null>(
    null
  );

  useEffect(() => {
    if (!zoomedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedProject(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [zoomedProject]);

  return (
    <section
      id="projetos"
      className="py-14 sm:py-18 border-b border-border-soft"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-9">
          <span className="inline-block font-mono text-xs font-medium tracking-[0.04em] uppercase text-teal mb-2">
            Catálogo de Trabalho
          </span>
          <h2 className="font-display font-bold text-[28px] sm:text-[38px] leading-[1.1] tracking-[-0.025em] text-ink">
            Projetos em produção e arquitetura real
          </h2>
          <p className="mt-1.5 max-w-[58ch] text-[15.5px] text-ink-secondary">
            Três sistemas principais com capturas reais das interfaces — mais a
            pasta física com utilitários desktop construídos fora do navegador.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 items-stretch">
          {PROJECTS_DATA.map((project) => {
            const isFull = project.featuredSpan === "full";

            return (
              <article
                key={project.id}
                className={`bg-surface border-[1.5px] border-border-soft hover:border-ink rounded-xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-tactile-md ${
                  isFull
                    ? "col-span-12 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]"
                    : "col-span-12 lg:col-span-6 flex flex-col"
                }`}
              >
                {/* Print real do projeto emoldurado */}
                <div
                  className={`bg-surface-soft p-4 sm:p-5 flex flex-col justify-center ${
                    isFull
                      ? "border-b lg:border-b-0 lg:border-r border-border-soft"
                      : "border-b border-border-soft"
                  }`}
                >
                  <div className="bg-surface border-[1.5px] border-ink rounded-lg shadow-tactile-sm overflow-hidden">
                    <div className="flex items-center justify-between gap-2 px-3 py-2 bg-canvas border-b border-border-soft font-mono text-[11px] text-ink-secondary">
                      <span className="truncate">{project.imageCaption}</span>
                      <button
                        type="button"
                        onClick={() => setZoomedProject(project)}
                        aria-label={`Ampliar captura de tela de ${project.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border-soft bg-surface hover:border-ink text-ink shrink-0"
                      >
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>Ampliar</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setZoomedProject(project)}
                      aria-label={`Visualizar captura ampliada de ${project.title}`}
                      className="block w-full text-left cursor-zoom-in"
                    >
                      <div className="relative aspect-[16/10] w-full bg-canvas overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes={
                            isFull
                              ? "(max-width: 1024px) 100vw, 620px"
                              : "(max-width: 1024px) 100vw, 540px"
                          }
                          className="object-cover object-top"
                        />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Ficha técnica do projeto */}
                <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-ink-muted">
                        {project.indexLabel}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded border font-mono text-[11.5px] font-medium ${
                          STATUS_STYLE[project.statusTone]
                        }`}
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl leading-tight tracking-[-0.02em] text-ink mb-2">
                      {project.title}
                    </h3>

                    {project.roleCallout && (
                      <div className="px-3 py-2 rounded bg-canvas border-l-[3px] border-teal text-[13.5px] text-ink mb-3">
                        <strong className="font-semibold">
                          Meu papel na equipe:
                        </strong>{" "}
                        {project.roleCallout.replace(
                          "Meu papel na equipe: ",
                          ""
                        )}
                      </div>
                    )}

                    <p className="text-[15px] leading-[1.58] text-ink-secondary mb-3">
                      {project.description}
                    </p>

                    <ul className="grid gap-1.5 text-[13.5px] text-ink-secondary">
                      {project.highlights.map((item) => (
                        <li key={item} className="relative pl-3.5">
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[9px] w-1.5 h-[2px] bg-teal"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-surface-soft font-mono text-[11.5px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-border-soft">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border-[1.5px] border-ink bg-accent hover:bg-accent-hover text-[13.5px] font-semibold text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-colors"
                        >
                          <span>{project.liveLabel ?? "Abrir ao vivo"}</span>
                          <ArrowUpRight
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border-[1.5px] border-ink bg-surface hover:bg-canvas text-[13.5px] font-semibold text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-colors"
                        >
                          <span>{project.repoLabel ?? "Código no GitHub"}</span>
                          <ArrowUpRight
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {project.privateNote && (
                        <span className="font-mono text-xs text-ink-muted">
                          {project.privateNote}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Item Pasta de Pequenos Projetos & Feitos integrado no catálogo */}
          <SmallProjectsFolder />
        </div>
      </div>

      {/* Lightbox limpo para visualizar o print real em tamanho grande */}
      {zoomedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Captura ampliada: ${zoomedProject.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedProject(null);
          }}
          className="fixed inset-0 z-50 bg-[#23251D]/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-5xl bg-surface border-2 border-ink rounded-xl shadow-[6px_6px_0_#23251D] overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-canvas border-b-[1.5px] border-ink">
              <div className="font-mono text-xs text-ink">
                {zoomedProject.title} — {zoomedProject.imageCaption}
              </div>
              <button
                type="button"
                onClick={() => setZoomedProject(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded border-[1.5px] border-ink bg-surface hover:bg-folder font-mono text-xs font-medium text-ink"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fechar Esc</span>
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-canvas">
              <Image
                src={zoomedProject.image}
                alt={zoomedProject.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
