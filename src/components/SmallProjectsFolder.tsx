"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import {
  SMALL_PROJECTS_DATA,
  type SmallProject,
} from "@/data/portfolioData";

export const OPEN_FOLDER_EVENT = "open-small-projects-folder";

export function triggerOpenFolder() {
  window.dispatchEvent(new CustomEvent(OPEN_FOLDER_EVENT));
}

function SmallProjectPreview({
  previewId,
  large = false,
}: {
  previewId: SmallProject["previewId"];
  large?: boolean;
}) {
  if (previewId === "pixel-cat") {
    const maxW = large ? "max-w-[360px]" : "max-w-[260px]";
    const minH = large ? "min-h-[134px]" : "min-h-[104px]";
    const catSize = large ? 86 : 68;

    return (
      <div
        className={`w-full ${maxW} bg-[#E9EEEB] border-[1.5px] border-ink rounded-lg overflow-hidden`}
      >
        <div
          className={`px-3.5 pt-3.5 pb-2 flex items-end justify-between ${minH}`}
        >
          <div className="bg-[#FFFDF7] border border-ink rounded-md px-2 py-1 font-mono text-[11px] text-ink self-start">
            prrr~
          </div>
          <svg
            width={catSize}
            height={catSize}
            viewBox="0 0 24 24"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="5" y="4" width="3" height="3" fill="#A96E38" />
            <rect x="16" y="4" width="3" height="3" fill="#A96E38" />
            <rect x="5" y="7" width="14" height="9" fill="#D99F62" />
            <rect x="8" y="7" width="2" height="3" fill="#8C592B" />
            <rect x="14" y="7" width="2" height="3" fill="#8C592B" />
            <rect x="11" y="7" width="2" height="2" fill="#8C592B" />
            <rect x="8" y="11" width="2" height="2" fill="#23251D" />
            <rect x="14" y="11" width="2" height="2" fill="#23251D" />
            <rect x="11" y="13" width="2" height="1" fill="#C97268" />
            <rect x="6" y="16" width="12" height="5" fill="#D99F62" />
            <rect x="7" y="16" width="10" height="1" fill="#C6C9BE" />
            <rect x="11" y="17" width="2" height="2" fill="#FCFCFA" />
            <rect x="18" y="15" width="3" height="2" fill="#A96E38" />
            <rect x="20" y="13" width="2" height="3" fill="#D99F62" />
            <rect x="7" y="21" width="3" height="2" fill="#F6E5D0" />
            <rect x="14" y="21" width="3" height="2" fill="#F6E5D0" />
          </svg>
          <div
            className="w-[18px] h-[18px] rounded-full bg-accent border border-ink mb-0.5"
            aria-hidden="true"
          />
        </div>
        <div className="h-[26px] bg-ink flex items-center justify-between px-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#4B7BE5]" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-folder" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-teal" />
          </div>
          <span className="font-mono text-[10px] text-canvas">
            taskbar colisão ON
          </span>
        </div>
      </div>
    );
  }

  if (previewId === "taskbar-media") {
    const maxW = large ? "max-w-[360px]" : "max-w-[260px]";

    return (
      <div
        className={`w-full ${maxW} bg-ink border-[1.5px] border-ink rounded-lg px-3 py-4 flex flex-col gap-3`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#C2C5B8]">
          <span>Windows Taskbar Overlay</span>
          <span>WASAPI Live</span>
        </div>
        <div className="bg-[#EAE2D3] border-[1.5px] border-border-soft rounded-full py-1.5 pl-2 pr-3 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-7 h-7 rounded-md border border-ink shrink-0"
              style={{
                background: "linear-gradient(135deg, #1B6B5C, #E09100)",
              }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <div className="font-sans font-semibold text-xs text-ink truncate">
                YouTube Music
              </div>
              <div className="font-mono text-[9.5px] text-ink-secondary">
                Paleta pastel ativa
              </div>
            </div>
          </div>
          <div
            className="flex items-end gap-[3px] h-4 shrink-0"
            aria-hidden="true"
          >
            <span className="eq-bar w-[3px] h-[14px] rounded-[1px] bg-teal" />
            <span className="eq-bar w-[3px] h-[16px] rounded-[1px] bg-accent" />
            <span className="eq-bar w-[3px] h-[12px] rounded-[1px] bg-teal" />
            <span className="eq-bar w-[3px] h-[15px] rounded-[1px] bg-ink" />
            <span className="eq-bar w-[3px] h-[11px] rounded-[1px] bg-teal" />
          </div>
        </div>
        <div className="flex justify-between font-mono text-[10px] text-canvas">
          <span>No-activate topmost</span>
          <span>0% CPU ocioso</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[260px] bg-surface border border-border-soft rounded-md p-4 font-mono text-xs text-ink-secondary">
      Preview técnico
    </div>
  );
}

export default function SmallProjectsFolder() {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const itemCountFormatted = String(SMALL_PROJECTS_DATA.length).padStart(
    2,
    "0"
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(SMALL_PROJECTS_DATA.map((item) => item.category))
    );
    return ["Todos", ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SMALL_PROJECTS_DATA.filter((item) => {
      if (activeCategory !== "Todos" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.title,
        item.summary,
        item.badge,
        ...item.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, search]);

  const selectedProject = useMemo(
    () => SMALL_PROJECTS_DATA.find((item) => item.id === selectedId) ?? null,
    [selectedId]
  );

  const syncUrlQuery = useCallback((open: boolean) => {
    try {
      const url = new URL(window.location.href);
      if (open) {
        url.searchParams.set("pasta", "feitos");
      } else {
        url.searchParams.delete("pasta");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors in restricted environments
    }
  }, []);

  const openExplorer = useCallback(() => {
    setIsOpen(true);
    setSelectedId(null);
    syncUrlQuery(true);
  }, [syncUrlQuery]);

  const closeExplorer = useCallback(() => {
    setIsOpen(false);
    setSelectedId(null);
    syncUrlQuery(false);
    triggerRef.current?.focus();
  }, [syncUrlQuery]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("pasta") === "feitos") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsOpen(true);
    }

    const onOpenEvent = () => openExplorer();
    window.addEventListener(OPEN_FOLDER_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_FOLDER_EVENT, onOpenEvent);
  }, [openExplorer]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeExplorer();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, closeExplorer]);

  return (
    <>
      {/* Pasta Física Amarela-Kraft dentro do catálogo de projetos */}
      <div className="col-span-12 mt-2" id="feitos">
        <button
          ref={triggerRef}
          type="button"
          onClick={openExplorer}
          aria-expanded={isOpen}
          aria-controls="folder-explorer"
          aria-label={`Abrir pasta Pequenos Projetos e Feitos contendo ${SMALL_PROJECTS_DATA.length} itens`}
          className="group relative w-full p-0 border-0 bg-transparent text-left block cursor-pointer"
        >
          <div className="relative pt-7">
            {/* Aba superior esquerda */}
            <div className="relative z-10 inline-flex items-center gap-2.5 px-4 pt-1.5 pb-2 ml-4 bg-folder-tab border-[1.5px] border-ink border-b-0 rounded-t-[10px] font-mono text-[12.5px] font-medium text-ink">
              <span>feitos/</span>
              <span className="opacity-70">·</span>
              <span>{itemCountFormatted} itens</span>
            </div>

            {/* Costas da pasta + folhas brancas espiando */}
            <div className="relative bg-folder-tab border-[1.5px] border-ink rounded-xl shadow-tactile-lg px-4 sm:px-5 pt-4.5 -mt-[1.5px]">
              <div
                className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 px-1 sm:px-3 -mb-4"
                aria-hidden="true"
              >
                {SMALL_PROJECTS_DATA.slice(0, 2).map((item, idx) => (
                  <div
                    key={item.id}
                    className={`${
                      idx === 1 ? "hidden md:flex" : "flex"
                    } bg-surface border-[1.5px] border-ink rounded-t-lg px-3.5 pt-3 pb-6 items-center justify-between gap-3 transition-transform duration-200 ease-out ${
                      idx === 0
                        ? "group-hover:-translate-x-0.5 group-hover:-translate-y-2.5 group-focus-visible:-translate-x-0.5 group-focus-visible:-translate-y-2.5"
                        : "group-hover:translate-x-0.5 group-hover:-translate-y-3.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-3.5"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-md border border-ink flex items-center justify-center shrink-0 ${
                          item.previewId === "taskbar-media"
                            ? "bg-[#EFE5F5]"
                            : "bg-canvas"
                        }`}
                      >
                        {item.previewId === "pixel-cat" ? (
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 16 16"
                            shapeRendering="crispEdges"
                          >
                            <rect x="3" y="2" width="2" height="2" fill="#B57B42" />
                            <rect x="11" y="2" width="2" height="2" fill="#B57B42" />
                            <rect x="3" y="4" width="10" height="7" fill="#D49B5E" />
                            <rect x="5" y="4" width="2" height="2" fill="#8C592B" />
                            <rect x="9" y="4" width="2" height="2" fill="#8C592B" />
                            <rect x="5" y="7" width="2" height="2" fill="#23251D" />
                            <rect x="9" y="7" width="2" height="2" fill="#23251D" />
                            <rect x="7" y="9" width="2" height="1" fill="#C97268" />
                            <rect x="4" y="11" width="8" height="3" fill="#D49B5E" />
                            <rect x="7" y="11" width="2" height="2" fill="#C6C9BE" />
                          </svg>
                        ) : (
                          <svg
                            width="28"
                            height="20"
                            viewBox="0 0 28 20"
                            fill="none"
                          >
                            <rect
                              x="1"
                              y="2"
                              width="26"
                              height="16"
                              rx="8"
                              fill="#E8D8EE"
                              stroke="#23251D"
                              strokeWidth="1.3"
                            />
                            <rect
                              x="4.5"
                              y="5.5"
                              width="9"
                              height="9"
                              rx="2.5"
                              fill="#1B6B5C"
                            />
                            <rect
                              x="16"
                              y="9"
                              width="2"
                              height="5"
                              rx="1"
                              fill="#23251D"
                            />
                            <rect
                              x="19.5"
                              y="6.5"
                              width="2"
                              height="7.5"
                              rx="1"
                              fill="#23251D"
                            />
                            <rect
                              x="23"
                              y="8"
                              width="2"
                              height="6"
                              rx="1"
                              fill="#23251D"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="block font-display font-bold text-[14.5px] text-ink truncate">
                          {item.title}
                        </span>
                        <span className="block font-mono text-[11px] text-ink-muted truncate">
                          {item.slug} · {item.metrics[0]?.value}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-[3px] bg-surface-soft text-ink shrink-0">
                      {item.stack[0]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bolso frontal tátil */}
              <div className="relative z-20 -mx-4 sm:-mx-5 px-4.5 py-5 sm:px-7 sm:py-6 bg-folder group-hover:bg-[#F6DA88] group-focus-visible:bg-[#F6DA88] border-t-[1.5px] border-ink rounded-[10px] flex flex-wrap items-center justify-between gap-5 transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                <div className="bg-surface border-[1.5px] border-ink rounded-lg px-4 py-3 shadow-tactile-sm max-w-[580px]">
                  <div className="flex items-center gap-2 font-mono text-[11.5px] text-teal mb-1">
                    <span>PASTA DE PROJETOS MENORES &amp; FEITOS</span>
                    <span>·</span>
                    <span>CATÁLOGO EXPANSÍVEL</span>
                  </div>
                  <h3 className="font-display font-bold text-[22px] leading-tight text-ink mb-1">
                    Pequenos Projetos &amp; Feitos
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Ferramentas autorais construídas fora da web — entre elas
                    um mascote em pixel art integrado à barra de tarefas do
                    Windows e uma pílula de mídia em PyQt6 com pulso de áudio ao
                    vivo.
                  </p>
                </div>

                <span className="inline-flex items-center gap-2.5 px-4.5 py-3 rounded-lg bg-surface group-hover:bg-accent border-[1.5px] border-ink shadow-tactile-sm font-display font-bold text-[15px] text-ink transition-transform duration-150 group-hover:translate-x-0.5">
                  <span>Abrir pasta ({itemCountFormatted} itens)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Janela Explorador da Pasta (sem bolinhas macOS) */}
      {isOpen && (
        <div
          id="folder-explorer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="explorer-heading"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeExplorer();
          }}
          className="fixed inset-0 z-50 bg-[#23251D]/60 flex items-center justify-center p-2.5 sm:p-5"
        >
          <div className="w-full max-w-[960px] max-h-[88vh] bg-surface border-2 border-ink rounded-xl shadow-[6px_6px_0_#23251D] flex flex-col overflow-hidden overscroll-contain">
            {/* Barra superior da pasta */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4.5 py-3.5 bg-folder border-b-[1.5px] border-ink">
              <div
                id="explorer-heading"
                className="flex items-center gap-2 font-mono text-[13px] font-medium text-ink"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 5.5C2.5 4.67 3.17 4 4 4H8.1L9.7 5.8H16C16.83 5.8 17.5 6.47 17.5 7.3V14.5C17.5 15.33 16.83 16 16 16H4C3.17 16 2.5 15.33 2.5 14.5V5.5Z"
                    fill="#FCFCFA"
                    stroke="#23251D"
                    strokeWidth="1.5"
                  />
                </svg>
                <span>
                  Projetos / Pequenos Projetos &amp; Feitos
                  {selectedProject ? ` / ${selectedProject.title}` : ""}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeExplorer}
                aria-label="Fechar pasta de projetos"
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded border-[1.5px] border-ink bg-surface hover:bg-canvas font-mono text-xs font-medium text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-transform duration-100"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fechar</span>
                <span className="opacity-65">Esc</span>
              </button>
            </div>

            {/* Toolbar (oculta na visualização de ficha individual) */}
            {!selectedProject && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-4.5 py-3 bg-canvas border-b border-border-soft">
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Filtrar por categoria"
                >
                  {categories.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={active}
                        className={`min-h-[34px] px-3 py-1 rounded border text-[13px] font-medium transition-colors ${
                          active
                            ? "bg-ink border-ink text-canvas"
                            : "bg-surface border-border-soft text-ink-secondary hover:border-ink hover:text-ink"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="relative flex-1 sm:flex-initial">
                    <label htmlFor="folder-search" className="sr-only">
                      Filtrar projetos na pasta
                    </label>
                    <Search
                      className="w-3.5 h-3.5 text-ink-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="folder-search"
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Filtrar projetos..."
                      className="h-[34px] w-full sm:w-[190px] pl-8 pr-2.5 rounded border border-border-soft bg-surface text-[13.5px] text-ink placeholder:text-ink-muted"
                    />
                  </div>

                  <div
                    className="inline-flex border border-ink rounded overflow-hidden bg-surface shrink-0"
                    role="group"
                    aria-label="Modo de visualização"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      aria-pressed={viewMode === "grid"}
                      className={`min-h-[32px] px-2.5 py-1 font-mono text-[11.5px] font-medium transition-colors ${
                        viewMode === "grid"
                          ? "bg-accent text-ink"
                          : "bg-transparent text-ink-secondary hover:text-ink"
                      }`}
                    >
                      Grade
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      aria-pressed={viewMode === "list"}
                      className={`min-h-[32px] px-2.5 py-1 font-mono text-[11.5px] font-medium border-l border-ink transition-colors ${
                        viewMode === "list"
                          ? "bg-accent text-ink"
                          : "bg-transparent text-ink-secondary hover:text-ink"
                      }`}
                    >
                      Lista
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Corpo rolável */}
            <div className="p-5 overflow-y-auto overscroll-contain flex-1 bg-surface">
              {selectedProject ? (
                <div className="grid gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded border-[1.5px] border-ink bg-canvas text-[13.5px] font-semibold text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-transform duration-100"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Voltar para a pasta</span>
                    </button>
                    <span className="inline-flex items-center px-2.5 py-1 rounded border border-border-soft bg-canvas font-mono text-[11.5px] font-medium text-ink">
                      {selectedProject.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-5 items-start">
                    <div className="bg-canvas border-[1.5px] border-ink rounded-lg p-5 flex flex-col gap-3.5">
                      <div className="flex justify-center">
                        <SmallProjectPreview
                          previewId={selectedProject.previewId}
                          large
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedProject.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="p-2.5 rounded bg-surface border border-border-soft"
                          >
                            <strong className="block font-mono text-[13.5px] text-ink">
                              {metric.value}
                            </strong>
                            <span className="block text-xs text-ink-muted">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-[26px] leading-tight text-ink mb-2">
                        {selectedProject.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-ink-secondary mb-3.5">
                        {selectedProject.description}
                      </p>

                      <ul className="grid gap-2 mb-4">
                        {selectedProject.highlights.map((point) => (
                          <li
                            key={point}
                            className="px-3 py-2 rounded bg-canvas border-l-[3px] border-accent text-sm text-ink"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-surface-soft font-mono text-[11.5px] text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                        <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border-soft">
                          {selectedProject.liveUrl && (
                            <a
                              href={selectedProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border-[1.5px] border-ink bg-accent hover:bg-accent-hover text-[13.5px] font-semibold text-ink shadow-tactile-sm"
                            >
                              <span>Abrir ao vivo</span>
                              <ArrowUpRight
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                          {selectedProject.repoUrl && (
                            <a
                              href={selectedProject.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border-[1.5px] border-ink bg-surface hover:bg-canvas text-[13.5px] font-semibold text-ink shadow-tactile-sm"
                            >
                              <span>Ver repositório</span>
                              <ArrowUpRight
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="text-center py-8 text-ink-secondary text-sm">
                  Nenhum item encontrado para &ldquo;{search}&rdquo;.
                </div>
              ) : (
                <div
                  className={
                    viewMode === "list"
                      ? "grid grid-cols-1 gap-3"
                      : "grid grid-cols-1 md:grid-cols-2 gap-4.5"
                  }
                >
                  {filteredItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full text-left p-0 border-[1.5px] border-border-soft hover:border-ink rounded-lg bg-canvas overflow-hidden flex transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-tactile-sm ${
                        viewMode === "list"
                          ? "flex-col md:flex-row items-stretch"
                          : "flex-col"
                      }`}
                    >
                      <div
                        className={`p-4 bg-surface flex items-center justify-center ${
                          viewMode === "list"
                            ? "w-full md:w-[240px] min-h-[120px] shrink-0 border-b md:border-b-0 md:border-r border-border-soft"
                            : "min-h-[152px] border-b border-border-soft"
                        }`}
                      >
                        <SmallProjectPreview previewId={item.previewId} />
                      </div>

                      <div className="p-4 flex flex-col gap-2 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11.5px] px-2 py-0.5 rounded border border-border-soft bg-surface text-ink">
                            {item.badge}
                          </span>
                          <span className="font-mono text-xs text-ink-muted">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-[19px] text-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-snug text-ink-secondary">
                          {item.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-surface-soft font-mono text-[11px] text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="mt-auto pt-1.5 font-mono text-xs font-medium text-teal">
                          Abrir ficha técnica →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Rodapé da janela */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4.5 py-2.5 bg-canvas border-t border-border-soft font-mono text-[11.5px] text-ink-muted">
              <span>
                {selectedProject
                  ? `${selectedProject.slug} · ${selectedProject.year}`
                  : `${filteredItems.length} ${
                      filteredItems.length === 1
                        ? "item exibido"
                        : "itens nesta pasta"
                    }`}
              </span>
              <span>
                {selectedProject
                  ? "Use Esc para fechar a janela"
                  : "Clique em um item para abrir a ficha técnica"}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
