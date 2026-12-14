import {
  CERTIFICATIONS_DATA,
  LANGUAGES_DATA,
  PERSONAL_INFO,
  TIMELINE_DATA,
} from "@/data/portfolioData";

export default function AboutSection() {
  return (
    <section id="trajetoria" className="py-14 sm:py-18">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-9">
          <span className="inline-block font-mono text-xs font-medium tracking-[0.04em] uppercase text-teal mb-2">
            Quem Constrói
          </span>
          <h2 className="font-display font-bold text-[28px] sm:text-[38px] leading-[1.1] tracking-[-0.025em] text-ink">
            Trajetória, formação e base técnica
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-7 items-start">
          <div className="bg-surface border-[1.5px] border-ink rounded-xl shadow-tactile-md p-6 sm:p-7 flex flex-col gap-4">
            {PERSONAL_INFO.storyParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-[1.65] text-ink-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4">
            <div className="bg-surface border-[1.5px] border-border-soft rounded-xl p-5">
              <span className="block font-mono text-[11.5px] uppercase tracking-[0.04em] text-teal mb-2.5">
                Formação &amp; Experiência
              </span>

              <ul className="grid gap-3">
                {TIMELINE_DATA.map((entry) => (
                  <li
                    key={entry.title}
                    className="grid grid-cols-1 sm:grid-cols-[118px_1fr] gap-1 sm:gap-3 text-sm"
                  >
                    <span className="font-mono text-xs text-ink-muted pt-0.5">
                      {entry.period}
                    </span>
                    <div>
                      <strong className="block text-ink font-semibold">
                        {entry.title}
                      </strong>
                      <span className="block text-[13.5px] text-ink-secondary">
                        {entry.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface border-[1.5px] border-border-soft rounded-xl p-5">
                <span className="block font-mono text-[11.5px] uppercase tracking-[0.04em] text-teal mb-2.5">
                  Idiomas
                </span>
                <ul className="grid gap-2 text-[13.5px] text-ink-secondary">
                  {LANGUAGES_DATA.map((lang) => (
                    <li key={lang.name}>
                      <strong className="text-ink font-semibold">
                        {lang.name}
                      </strong>{" "}
                      · {lang.level}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface border-[1.5px] border-border-soft rounded-xl p-5">
                <span className="block font-mono text-[11.5px] uppercase tracking-[0.04em] text-teal mb-2.5">
                  Certificações (Nov/2026)
                </span>
                <ul className="grid gap-2 text-[13.5px] text-ink-secondary">
                  {CERTIFICATIONS_DATA.map((cert) => (
                    <li key={cert.title}>
                      <strong className="text-ink font-semibold">
                        {cert.title}
                      </strong>{" "}
                      · {cert.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
