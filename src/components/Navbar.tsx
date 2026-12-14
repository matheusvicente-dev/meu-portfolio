"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PERSONAL_INFO, SMALL_PROJECTS_DATA } from "@/data/portfolioData";
import { FolderMarkIcon } from "./Icons";
import { triggerOpenFolder } from "./SmallProjectsFolder";

const NAV_LINKS = [
  { href: "#projetos", id: "projetos", label: "Projetos" },
  { href: "#ferramentas", id: "ferramentas", label: "Ferramentas" },
  { href: "#trajetoria", id: "trajetoria", label: "Trajetória" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("topo");

  useEffect(() => {
    const sections = ["topo", "projetos", "ferramentas", "trajetoria", "contato"];

    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 60) {
        setActiveSection("contato");
        return;
      }

      const scrollPos = window.scrollY + 130;
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const folderCount = String(SMALL_PROJECTS_DATA.length).padStart(2, "0");

  return (
    <header className="sticky top-0 z-40 bg-canvas border-b border-border-soft">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between gap-4">
        <a
          href="#topo"
          className="group inline-flex items-center gap-2.5 font-display font-bold text-[17px] tracking-tight text-ink"
          aria-label={`${PERSONAL_INFO.name} — Início`}
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-md bg-surface border-[1.5px] border-ink shadow-tactile-sm flex items-center justify-center font-mono text-[13px] font-medium text-ink transition-transform duration-150 group-hover:translate-x-[1px] group-hover:translate-y-[1px]"
          >
            {PERSONAL_INFO.monogram}
          </span>
          <span>{PERSONAL_INFO.name}</span>
        </a>

        <nav
          className="hidden md:flex items-center gap-1.5"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-surface-soft text-ink"
                    : "text-ink-secondary hover:bg-surface-soft hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => triggerOpenFolder()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-border-soft bg-surface hover:bg-folder hover:border-ink text-sm font-medium text-ink transition-colors"
          >
            <FolderMarkIcon className="w-4 h-4" />
            <span>Pasta de Feitos</span>
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded-[3px] bg-surface-soft text-ink">
              {folderCount}
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contato"
            className={`hidden md:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg border-[1.5px] border-ink font-semibold text-sm text-ink shadow-tactile-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-colors ${
              activeSection === "contato"
                ? "bg-folder"
                : "bg-accent hover:bg-accent-hover"
            }`}
          >
            Conectar
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={
              mobileMenuOpen
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
            }
            className="md:hidden w-[42px] h-[42px] rounded-lg border-[1.5px] border-ink bg-surface text-ink inline-flex items-center justify-center shadow-tactile-sm"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="md:hidden bg-surface border-t-[1.5px] border-ink px-4 sm:px-6 py-4"
        >
          <nav
            className="flex flex-col gap-2"
            aria-label="Navegação mobile"
          >
            <a
              href="#projetos"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded border border-border-soft bg-canvas text-[15px] font-medium text-ink"
            >
              <span>Projetos Principais</span>
              <span className="font-mono text-xs text-ink-muted">03</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                triggerOpenFolder();
              }}
              className="min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded border border-ink bg-folder text-[15px] font-medium text-ink text-left"
            >
              <span>Pasta: Pequenos Projetos &amp; Feitos</span>
              <span className="font-mono text-xs">{folderCount}</span>
            </button>

            <a
              href="#ferramentas"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded border border-border-soft bg-canvas text-[15px] font-medium text-ink"
            >
              <span>Caixa de Ferramentas</span>
            </a>

            <a
              href="#trajetoria"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded border border-border-soft bg-canvas text-[15px] font-medium text-ink"
            >
              <span>Trajetória &amp; Formação</span>
            </a>

            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded border border-border-soft bg-canvas text-[15px] font-medium text-ink"
            >
              <span>LinkedIn &amp; GitHub</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
