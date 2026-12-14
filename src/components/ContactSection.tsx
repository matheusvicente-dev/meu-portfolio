import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function ContactSection() {
  return (
    <section
      id="contato"
      className="bg-inverse text-canvas pt-14 sm:pt-16 pb-10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-center pb-10 border-b border-[#3A3D32]">
          <div>
            <h2 className="font-display font-bold text-[28px] sm:text-[38px] leading-[1.08] tracking-[-0.025em] text-canvas mb-3">
              {PERSONAL_INFO.closingTitle}
            </h2>
            <p className="max-w-[48ch] text-[15.5px] leading-[1.6] text-[#C2C5B8]">
              {PERSONAL_INFO.closingText}
            </p>
          </div>

          <div className="grid gap-3">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3.5 px-4.5 py-4 rounded-lg bg-[#2E3126] hover:bg-[#363A2D] border-[1.5px] border-[#4A4E3E] hover:border-accent text-canvas transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className="w-10 h-10 rounded bg-accent text-ink flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-bold text-base text-canvas">
                    LinkedIn
                  </span>
                  <span className="block font-mono text-xs text-[#C2C5B8] truncate">
                    {PERSONAL_INFO.linkedinHandle}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3.5 px-4.5 py-4 rounded-lg bg-[#2E3126] hover:bg-[#363A2D] border-[1.5px] border-[#4A4E3E] hover:border-accent text-canvas transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className="w-10 h-10 rounded bg-canvas text-ink flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <GithubIcon className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-bold text-base text-canvas">
                    GitHub
                  </span>
                  <span className="block font-mono text-xs text-[#C2C5B8] truncate">
                    {PERSONAL_INFO.githubHandle}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
