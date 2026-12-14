import { CAPABILITIES_DATA } from "@/data/portfolioData";

export default function TechStackSection() {
  return (
    <section
      id="ferramentas"
      className="py-14 sm:py-18 border-b border-border-soft"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-9">
          <span className="inline-block font-mono text-xs font-medium tracking-[0.04em] uppercase text-teal mb-2">
            Caixa de Ferramentas
          </span>
          <h2 className="font-display font-bold text-[28px] sm:text-[38px] leading-[1.1] tracking-[-0.025em] text-ink">
            Tecnologias que uso no dia a dia
          </h2>
          <p className="mt-1.5 max-w-[56ch] text-[15.5px] text-ink-secondary">
            Organizadas por tipo de entrega real — sem notas inventadas nem
            listas infladas de linguagens que não entram nos meus projetos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4.5">
          {CAPABILITIES_DATA.map((group) => (
            <div
              key={group.number}
              className="bg-surface border-[1.5px] border-border-soft rounded-xl p-5 flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-soft">
                <h3 className="font-display font-bold text-[17px] text-ink">
                  {group.title}
                </h3>
                <span className="font-mono text-[11.5px] text-ink-muted">
                  {group.number}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <li
                    key={tool.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-canvas border border-border-soft text-[13.5px] font-medium text-ink"
                  >
                    <span
                      className="w-2 h-2 rounded-[2px] shrink-0"
                      style={{ backgroundColor: tool.color }}
                      aria-hidden="true"
                    />
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto text-[13px] leading-snug text-ink-secondary">
                {group.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
